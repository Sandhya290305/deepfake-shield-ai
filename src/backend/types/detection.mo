module {
  public type MediaType = { #image; #video };

  public type Verdict = { #real; #ai };

  public type Sensitivity = { #low; #medium; #high };

  public type EvidenceItem = {
    name : Text;
    description : Text;
    severity : Text; // "low" | "medium" | "high"
  };

  public type SuspiciousZone = {
    x : Float;
    y : Float;
    width : Float;
    height : Float;
    name : Text;
  };

  public type VideoTimestampEvent = {
    timestampSeconds : Float;
    name : Text;
    description : Text;
  };

  public type AnalysisResult = {
    id : Nat;
    userId : Principal;
    mediaType : MediaType;
    verdict : Verdict;
    realProbability : Float;
    aiProbability : Float;
    confidenceScore : Float;
    evidenceList : [EvidenceItem];
    suspiciousZones : [SuspiciousZone];
    videoTimeline : [VideoTimestampEvent];
    thumbnailUrl : Text;
    timestamp : Int;
  };

  public type AnalysisInput = {
    mediaType : MediaType;
    thumbnailUrl : Text;
    // Additional metadata passed by the frontend for display purposes
    fileName : Text;
  };

  public type UserSettings = {
    userId : Principal;
    sensitivity : Sensitivity;
  };
};
