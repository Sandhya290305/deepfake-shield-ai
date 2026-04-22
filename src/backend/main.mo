import Types "types/detection";
import DetectionMixin "mixins/detection-api";
import List "mo:core/List";
import Map "mo:core/Map";

actor {
  let results = List.empty<Types.AnalysisResult>();
  let settingsMap = Map.empty<Principal, Types.UserSettings>();
  let nextId = { var value : Nat = 0 };

  include DetectionMixin(results, settingsMap, nextId);
};
