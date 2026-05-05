import Conf from "conf";
import path from "path";
import os from "os";

const schema = {
  accessToken: { type: "string" },
  refreshToken: { type: "string" },
  username: { type: "string" },
};

export const credentials = new Conf({
  projectName: "insighta",
  configName: "credentials",
  cwd: path.join(os.homedir(), ".insighta"),
  fileExtension: "json",
  schema,
});
