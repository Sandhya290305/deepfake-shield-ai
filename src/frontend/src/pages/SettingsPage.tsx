import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Bell, Eye, Settings2, Shield, Zap } from "lucide-react";
import { motion } from "motion/react";
import { Layout } from "../components/Layout";
import { useAnalysis } from "../hooks/useAnalysis";
import type { Sensitivity } from "../types";

const sensitivityOptions: {
  value: Sensitivity;
  label: string;
  desc: string;
  color: string;
}[] = [
  {
    value: "low",
    label: "Conservative",
    desc: "Fewer false positives, higher threshold",
    color: "neon-green",
  },
  {
    value: "medium",
    label: "Balanced",
    desc: "Optimal accuracy for most use cases",
    color: "neon-blue",
  },
  {
    value: "high",
    label: "Aggressive",
    desc: "Maximum detection, may flag borderline media",
    color: "neon-red",
  },
];

export default function SettingsPage() {
  const { getSettings, updateSettings } = useAnalysis();
  const settings = getSettings();

  return (
    <Layout>
      <div
        className="max-w-2xl mx-auto px-4 sm:px-6 py-8 w-full"
        data-ocid="settings.page"
      >
        <motion.div
          initial={{ y: -12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-8"
        >
          <div className="flex items-center gap-2 mb-1">
            <Settings2 className="w-5 h-5 neon-blue" />
            <h1 className="font-display font-bold text-2xl text-foreground">
              Settings
            </h1>
          </div>
          <p className="text-muted-foreground text-sm">
            Configure detection sensitivity and preferences
          </p>
        </motion.div>

        {/* Detection sensitivity */}
        <motion.div
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-2xl p-6 mb-4"
        >
          <div className="flex items-center gap-2 mb-4">
            <Zap className="w-4 h-4 neon-blue" />
            <h2 className="font-display font-semibold text-foreground">
              Detection Sensitivity
            </h2>
          </div>
          <div className="space-y-2" data-ocid="settings.sensitivity_options">
            {sensitivityOptions.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => updateSettings({ sensitivity: opt.value })}
                className={`w-full flex items-center justify-between p-4 rounded-xl transition-smooth text-left ${
                  settings.sensitivity === opt.value
                    ? "bg-primary/15 border border-primary/40 glow-blue"
                    : "bg-muted/20 border border-transparent hover:border-white/10"
                }`}
                data-ocid={`settings.sensitivity_${opt.value}`}
              >
                <div>
                  <p
                    className={`font-medium text-sm ${settings.sensitivity === opt.value ? opt.color : "text-foreground"}`}
                  >
                    {opt.label}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {opt.desc}
                  </p>
                </div>
                {settings.sensitivity === opt.value && (
                  <Badge
                    variant="outline"
                    className={`border-primary/40 ${opt.color} text-xs shrink-0 ml-2`}
                  >
                    Active
                  </Badge>
                )}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Toggles */}
        <motion.div
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-2xl p-6 mb-4"
        >
          <div className="flex items-center gap-2 mb-4">
            <Eye className="w-4 h-4 neon-blue" />
            <h2 className="font-display font-semibold text-foreground">
              Display Options
            </h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-sm font-medium text-foreground">
                  Show Suspicious Zones
                </Label>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Overlay red detection boxes on result image
                </p>
              </div>
              <Switch
                checked={settings.showSuspiciousZones}
                onCheckedChange={(v) =>
                  updateSettings({ showSuspiciousZones: v })
                }
                data-ocid="settings.show_zones_switch"
              />
            </div>
            <div className="h-px bg-border" />
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-sm font-medium text-foreground">
                  Auto-Analyze on Upload
                </Label>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Start analysis immediately when file is selected
                </p>
              </div>
              <Switch
                checked={settings.autoAnalyze}
                onCheckedChange={(v) => updateSettings({ autoAnalyze: v })}
                data-ocid="settings.auto_analyze_switch"
              />
            </div>
          </div>
        </motion.div>

        {/* Notifications */}
        <motion.div
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="glass rounded-2xl p-6"
        >
          <div className="flex items-center gap-2 mb-4">
            <Bell className="w-4 h-4 neon-blue" />
            <h2 className="font-display font-semibold text-foreground">
              Notifications
            </h2>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-sm font-medium text-foreground">
                Analysis Alerts
              </Label>
              <p className="text-xs text-muted-foreground mt-0.5">
                Get notified when analysis completes
              </p>
            </div>
            <Switch
              checked={settings.notificationsEnabled}
              onCheckedChange={(v) =>
                updateSettings({ notificationsEnabled: v })
              }
              data-ocid="settings.notifications_switch"
            />
          </div>
        </motion.div>

        {/* System info */}
        <motion.div
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="glass-subtle rounded-xl p-4 mt-4"
        >
          <div className="flex items-center gap-2 mb-3">
            <Shield className="w-4 h-4 text-muted-foreground" />
            <span className="text-xs font-mono text-muted-foreground tracking-widest uppercase">
              System Info
            </span>
          </div>
          <div className="space-y-1.5">
            {[
              { label: "Engine Version", value: "v2.4.1" },
              { label: "CNN Model", value: "ResNet-152 + ViT-Large" },
              { label: "Audio Model", value: "WavLM-Base+" },
              { label: "Platform", value: "Internet Computer" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between"
              >
                <span className="text-xs text-muted-foreground">
                  {item.label}
                </span>
                <span className="text-xs font-mono neon-blue">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </Layout>
  );
}
