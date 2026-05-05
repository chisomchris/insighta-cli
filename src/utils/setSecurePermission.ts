import fs from "fs";
import path from "path";
import os from "os";

const configPath = path.join(os.homedir(), ".insighta", "credentials.json");

export const setSecurePermissions = () => {
  try {
    if (fs.existsSync(configPath)) {
      fs.chmodSync(configPath, 0o600);
    }
  } catch (error) {
    console.error("Failed to set file permissions:", error);
  }
};
