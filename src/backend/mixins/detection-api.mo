import Types "../types/detection";
import DetectionLib "../lib/detection";
import List "mo:core/List";
import Map "mo:core/Map";
import Time "mo:core/Time";

mixin (
  results : List.List<Types.AnalysisResult>,
  settingsMap : Map.Map<Principal, Types.UserSettings>,
  nextId : { var value : Nat },
) {
  /// Submit a new media item for analysis. Returns the simulated result.
  public shared ({ caller }) func analyzeMedia(input : Types.AnalysisInput) : async Types.AnalysisResult {
    let id = nextId.value;
    nextId.value += 1;
    let settings = DetectionLib.getSettings(settingsMap, caller);
    let timestamp = Time.now();
    let result = DetectionLib.simulateAnalysis(id, caller, input, settings.sensitivity, timestamp);
    results.add(result);
    result;
  };

  /// Returns all analysis history records for the authenticated caller.
  public query ({ caller }) func getHistory() : async [Types.AnalysisResult] {
    DetectionLib.getHistory(results, caller);
  };

  /// Deletes all history records for the authenticated caller.
  public shared ({ caller }) func clearHistory() : async () {
    DetectionLib.clearHistory(results, caller);
  };

  /// Returns the settings for the authenticated caller.
  public query ({ caller }) func getSettings() : async Types.UserSettings {
    DetectionLib.getSettings(settingsMap, caller);
  };

  /// Updates the sensitivity setting for the authenticated caller.
  public shared ({ caller }) func updateSettings(sensitivity : Types.Sensitivity) : async () {
    DetectionLib.updateSettings(settingsMap, caller, sensitivity);
  };
};
