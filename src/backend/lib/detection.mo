import Types "../types/detection";
import List "mo:core/List";
import Map "mo:core/Map";
import Array "mo:core/Array";
import Float "mo:core/Float";
import Int "mo:core/Int";
import Principal "mo:core/Principal";

module {
  // Deterministic pseudo-random based on seed values
  // Returns a float in [0, 1)
  private func pseudoRand(s1 : Nat, s2 : Nat, index : Nat) : Float {
    let a : Nat = 1_664_525;
    let c : Nat = 1_013_904_223;
    let m : Nat = 4_294_967_296; // 2^32
    let mixed = ((s1 * a + c + s2 * 6_364_136 + index * 1_442_695) % m);
    (mixed % 100_000).toFloat() / 100_000.0;
  };

  // Returns a float in [min, max]
  private func randRange(s1 : Nat, s2 : Nat, index : Nat, min : Float, max : Float) : Float {
    min + pseudoRand(s1, s2, index) * (max - min);
  };

  // High-confidence bias: 80% chance of 85-100%, 20% chance of 70-85%
  private func highConfidence(s1 : Nat, s2 : Nat, index : Nat) : Float {
    let r = pseudoRand(s1, s2, index);
    if (r < 0.8) {
      0.85 + pseudoRand(s1, s2, index + 100) * 0.15
    } else {
      0.70 + pseudoRand(s1, s2, index + 200) * 0.15
    };
  };

  private let imageEvidencePool : [(Text, Text, Text)] = [
    ("Pixel Pattern Irregularities", "Unnatural pixel clustering detected in multiple regions, consistent with GAN-generated textures.", "high"),
    ("Hair Edge Artifacts", "Jagged or blurred transitions at hair boundaries suggest AI compositing.", "medium"),
    ("Lighting & Shadow Mismatch", "Light source directions are inconsistent across facial features.", "high"),
    ("Background Blending Errors", "Seamless boundary anomalies detected near subject edges.", "medium"),
    ("Finger/Hand Deformities", "Anatomical inconsistencies found in extremity geometry.", "high"),
    ("Metadata Tampering", "EXIF data shows signs of modification or stripping.", "medium"),
    ("Compression Artifact Analysis", "Unusual DCT block patterns indicate re-encoding or synthesis.", "low"),
    ("Skin Texture Anomaly", "Skin pore distribution appears statistically uniform — atypical of real photography.", "medium"),
    ("Eye Reflection Inconsistency", "Corneal reflections do not match environmental lighting model.", "high"),
    ("Facial Symmetry Deviation", "Subtle left-right asymmetry breaks characteristic of known deepfake models.", "low"),
  ];

  private let videoEvidencePool : [(Text, Text, Text)] = [
    ("Lip Sync Mismatch", "Audio waveform desynchronized with lip movement in multiple segments.", "high"),
    ("Face Morph Flickering", "Temporal flickering artifacts detected around facial contours between frames.", "high"),
    ("Eye Blink Irregularity", "Blink frequency and duration deviate from biological norms.", "medium"),
    ("Skin Texture Frame Changes", "Skin texture variance between consecutive frames exceeds natural threshold.", "medium"),
    ("Audio Mismatch", "Spectral analysis reveals voice cloning artifacts in frequency bands.", "high"),
    ("Background Warping", "Background pixel flow is inconsistent with camera movement vectors.", "medium"),
    ("Head Movement Glitches", "Head pose estimation shows non-physical transitions between frames.", "high"),
    ("Frame Interpolation Artifacts", "Ghosting patterns suggest AI-based frame synthesis.", "low"),
    ("Voice Cloning Indicators", "Mel-frequency cepstral coefficients match known voice synthesis patterns.", "high"),
    ("Metadata Inconsistencies", "Container metadata timestamps are non-monotonic.", "low"),
  ];

  private let imageZoneLabels : [Text] = [
    "Texture anomaly",
    "Edge artifact",
    "Lighting inconsistency",
    "Blending error",
    "GAN fingerprint",
    "Compression block",
    "Symmetry break",
  ];

  private let videoEventLabels : [(Text, Text)] = [
    ("Lip mismatch", "Lip sync deviation detected"),
    ("Face artifact", "Face morph flickering observed"),
    ("Voice anomaly", "Voice cloning signature found"),
    ("Eye blink", "Unnatural blink pattern"),
    ("Skin flicker", "Skin texture inconsistency"),
    ("Head glitch", "Non-physical head pose transition"),
    ("Background warp", "Background pixel warping detected"),
  ];

  public func simulateAnalysis(
    id : Nat,
    caller : Principal,
    input : Types.AnalysisInput,
    sensitivity : Types.Sensitivity,
    timestamp : Int,
  ) : Types.AnalysisResult {
    let s1 = id + 1;
    // Convert timestamp to a seed nat (use absolute value)
    let s2 = Int.abs(timestamp) % 999_999_937;

    // Determine verdict — roughly 50/50 with slight AI bias for demo realism
    let verdictRand = pseudoRand(s1, s2, 0);
    let isAI = verdictRand < 0.52;
    let verdict : Types.Verdict = if (isAI) { #ai } else { #real };

    // Confidence score biased toward high values (85-100%)
    let dominantProb = highConfidence(s1, s2, 1);
    let realProbability : Float = if (isAI) { 1.0 - dominantProb } else { dominantProb };
    let aiProbability : Float = if (isAI) { dominantProb } else { 1.0 - dominantProb };

    // Sensitivity affects how many evidence items are found
    let sensitivityThreshold : Float = switch (sensitivity) {
      case (#low)    { 0.25 };
      case (#medium) { 0.55 };
      case (#high)   { 0.80 };
    };

    let pool = switch (input.mediaType) {
      case (#image) { imageEvidencePool };
      case (#video) { videoEvidencePool };
    };

    // Select random subset of evidence items
    let poolSize = pool.size();
    var evidenceItems : [Types.EvidenceItem] = [];
    var i = 0;
    while (i < poolSize) {
      let r = pseudoRand(s1, s2, 10 + i);
      // AI verdict: higher chance of triggering evidence; real: lower
      let threshold = if (isAI) {
        sensitivityThreshold * 0.85
      } else {
        sensitivityThreshold * 0.30
      };
      if (r < threshold) {
        let (lbl, description, severity) = pool[i];
        evidenceItems := evidenceItems.concat([{ name = lbl; description; severity }]);
      };
      i += 1;
    };

    // Guarantee minimum evidence items
    let minEvidence = if (isAI) { 2 } else { 1 };
    if (evidenceItems.size() < minEvidence) {
      let (lbl0, description0, severity0) = pool[0];
      evidenceItems := evidenceItems.concat([{ name = lbl0; description = description0; severity = severity0 }]);
    };
    if (isAI and evidenceItems.size() < 2) {
      let (lbl1, description1, severity1) = pool[1];
      evidenceItems := evidenceItems.concat([{ name = lbl1; description = description1; severity = severity1 }]);
    };

    // Suspicious zones (images only)
    let suspiciousZones : [Types.SuspiciousZone] = switch (input.mediaType) {
      case (#image) {
        let rawCount = (pseudoRand(s1, s2, 20) * 4.0).toInt();
        let numZones : Nat = if (isAI) {
          2 + Int.abs(rawCount)
        } else {
          Int.abs(rawCount) % 2
        };
        var zones : [Types.SuspiciousZone] = [];
        var zi = 0;
        while (zi < numZones) {
          let zx = randRange(s1, s2, 30 + zi, 0.05, 0.75);
          let zy = randRange(s1, s2, 40 + zi, 0.05, 0.75);
          let zw = randRange(s1, s2, 50 + zi, 0.08, 0.22);
          let zh = randRange(s1, s2, 60 + zi, 0.08, 0.22);
          let labelIdx = (id + zi) % imageZoneLabels.size();
          let zoneLabel = imageZoneLabels[labelIdx];
          zones := zones.concat([{ x = zx; y = zy; width = zw; height = zh; name = zoneLabel }]);
          zi += 1;
        };
        zones;
      };
      case (#video) { [] };
    };

    // Video timeline events (video only)
    let videoTimeline : [Types.VideoTimestampEvent] = switch (input.mediaType) {
      case (#video) {
        let rawCount = (pseudoRand(s1, s2, 70) * 5.0).toInt();
        let numEvents : Nat = if (isAI) {
          3 + Int.abs(rawCount)
        } else {
          Int.abs(rawCount) % 3
        };
        var events : [Types.VideoTimestampEvent] = [];
        var ei = 0;
        while (ei < numEvents) {
          let ts = randRange(s1, s2, 80 + ei, 1.5, 58.0);
          let labelIdx = (id + ei * 3) % videoEventLabels.size();
          let (evtLabel, description) = videoEventLabels[labelIdx];
          events := events.concat([{ timestampSeconds = ts; name = evtLabel; description }]);
          ei += 1;
        };
        // Sort events by timestamp ascending
        events.sort(
          func(a : Types.VideoTimestampEvent, b : Types.VideoTimestampEvent) : { #less; #equal; #greater } {
            if (a.timestampSeconds < b.timestampSeconds) { #less } else if (a.timestampSeconds > b.timestampSeconds) {
              #greater;
            } else { #equal };
          },
        );
      };
      case (#image) { [] };
    };

    {
      id;
      userId = caller;
      mediaType = input.mediaType;
      verdict;
      realProbability;
      aiProbability;
      confidenceScore = dominantProb;
      evidenceList = evidenceItems;
      suspiciousZones;
      videoTimeline;
      thumbnailUrl = input.thumbnailUrl;
      timestamp;
    };
  };

  public func getHistory(
    results : List.List<Types.AnalysisResult>,
    caller : Principal,
  ) : [Types.AnalysisResult] {
    results.filter(func(r : Types.AnalysisResult) : Bool {
      Principal.equal(r.userId, caller)
    }).toArray();
  };

  public func clearHistory(
    results : List.List<Types.AnalysisResult>,
    caller : Principal,
  ) {
    let toKeep = results.filter(func(r : Types.AnalysisResult) : Bool {
      not Principal.equal(r.userId, caller)
    });
    results.clear();
    results.append(toKeep);
  };

  public func getSettings(
    settingsMap : Map.Map<Principal, Types.UserSettings>,
    caller : Principal,
  ) : Types.UserSettings {
    switch (settingsMap.get(caller)) {
      case (?s) { s };
      case null {
        { userId = caller; sensitivity = #medium };
      };
    };
  };

  public func updateSettings(
    settingsMap : Map.Map<Principal, Types.UserSettings>,
    caller : Principal,
    sensitivity : Types.Sensitivity,
  ) {
    settingsMap.add(caller, { userId = caller; sensitivity });
  };
};
