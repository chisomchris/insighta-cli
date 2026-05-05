import crypto from "crypto";
import open from "open";
import express, { Response } from "express";
import { credentials } from "../utils/config.js";
import ora from "ora";
import { generate } from "../utils/hasher.js";
import chalk from "chalk";
import { setSecurePermissions } from "../utils/setSecurePermission.js";

const sendHtmlResponse = (
  res: Response,
  title: string,
  message: string,
  color = "#2ea44f",
) => {
  res.send(`
    <html>
      <body style="font-family: sans-serif; text-align: center; padding-top: 50px; background-color: #f6f8fa;">
        <div style="max-width: 500px; margin: auto; padding: 40px; background: white; border-radius: 8px; box-shadow: 0 4px 10px rgba(0,0,0,0.1);">
          <h1 style="color: ${color};">${title}</h1>
          <p style="color: #57606a; line-height: 1.6;">${message}</p>
          <p style="font-size: 12px; color: #8c959f; margin-top: 20px;">You can close this window now.</p>
        </div>
      </body>
    </html>
  `);
};

// export const login = async () => {
//   const state = crypto.randomBytes(32).toString("hex");
//   const { code_challenge, code_verifier, code_challenge_method } =
//     await generate();

//   const app = express();
//   const server = app.listen(4649);
//   const spinner = ora("Waiting for authentication in browser...").start();

//   app.get("/callback", async (req, res) => {
//     const { code, state: returnedState } = req.query;

//     if (returnedState !== state) {
//       spinner.fail("Security mismatch: State does not match.");
//       sendHtmlResponse(
//         res,
//         "❌ Security Mismatch",
//         "The authentication state did not match. Please try again.",
//         "#cf222e",
//       );
//       setTimeout(() => process.exit(1), 1000);
//       return;
//     }

//     try {
//       const response = await fetch(
//         "http://localhost:3000/api/auth/github/callback/cli",
//         {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ code, code_verifier }),
//         },
//       );

//       const result = await response.json();

//       if (
//         response.ok &&
//         result?.data?.accessToken &&
//         result?.data?.refreshToken &&
//         result?.data?.user?.username
//       ) {
//         const { data } = result;
//         credentials.set("accessToken", data.accessToken);
//         credentials.set("refreshToken", data.refreshToken);
//         credentials.set("username", data.user?.username || "user");

//         spinner.succeed(`Logged in as @${data.user.username}`);
//         sendHtmlResponse(
//           res,
//           "✅ Authentication Successful!",
//           "Insighta has been authorized. Return to your terminal to continue.",
//         );
//       } else {
//         const errorMsg =
//           result?.message || "Could not verify credentials with the server.";
//         spinner.fail(`Login Failed: ${errorMsg}`);
//         sendHtmlResponse(res, "❌ Login Failed", errorMsg, "#cf222e");
//       }
//     } catch (err) {
//       spinner.fail("An unexpected error occurred during authentication.");
//       sendHtmlResponse(
//         res,
//         "❌ Unexpected Error",
//         "Check your internet connection and try again.",
//         "#cf222e",
//       );
//     } finally {
//       server.close();
//       setTimeout(() => process.exit(0), 1000);
//     }
//   });

//   const params = new URLSearchParams({
//     client_id: process.env.GITHUB_CLIENT_ID!,
//     redirect_uri: process.env.GITHUB_CALLBACK_URL!,
//     scope: "user:email",
//     state,
//     code_challenge,
//     code_challenge_method,
//   });

//   const authUrl = `https://github.com/login/oauth/authorize?${params.toString()}`;
//   await open(authUrl);
// };

export const whoami = async () => {
  const username = credentials.get("username");
  const token = credentials.get("accessToken") as string;

  if (!username || !token) {
    console.log(chalk.red("Error: You are not logged in."));
    console.log(`Run ${chalk.cyan("insighta login")} to authenticate.`);
    return;
  }

  console.log(`Logged in as: ${chalk.green(`@${username}`)}`);
};

export const login = async () => {
  const state = crypto.randomBytes(32).toString("hex");
  const { code_challenge, code_verifier, code_challenge_method } =
    await generate();

  const app = express();
  const server = app.listen(4649);
  const spinner = ora("Waiting for authentication in browser...").start();

  app.get("/callback", async (req, res) => {
    const { code, state: returnedState } = req.query;

    if (returnedState !== state) {
      spinner.fail("Security mismatch: State does not match.");
      sendHtmlResponse(
        res,
        "❌ Security Mismatch",
        "The authentication state did not match. Please try again.",
        "#cf222e",
      );
      setTimeout(() => process.exit(1), 1000);
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:3000/api/auth/github/callback/",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ code, code_verifier }),
        },
      );
      const result = await response.json();

      if (
        response.ok &&
        result?.data?.accessToken &&
        result?.data?.refreshToken &&
        result?.data?.user?.username
      ) {
        const { data } = result;
        credentials.set("accessToken", data.accessToken);
        credentials.set("refreshToken", data.refreshToken);
        credentials.set("username", data.user?.username || "user");

        spinner.succeed(`Logged in as @${data.user.username}`);
        sendHtmlResponse(
          res,
          "✅ Authentication Successful!",
          "Insighta has been authorized. Return to your terminal to continue.",
        );
        setSecurePermissions();
      } else {
        const errorMsg =
          result?.message || "Could not verify credentials with the server.";
        spinner.fail(`Login Failed: ${errorMsg}`);
        sendHtmlResponse(res, "❌ Login Failed", errorMsg, "#cf222e");
      }
    } catch (err) {
      spinner.fail("An unexpected error occurred during authentication.");
      sendHtmlResponse(
        res,
        "❌ Unexpected Error",
        "Check your internet connection and try again.",
        "#cf222e",
      );
    } finally {
      server.close();
      setTimeout(() => process.exit(0), 1000);
    }
  });

  const params = new URLSearchParams({
    client_id: "Iv23liZrpscOnCqJayVU",
    redirect_uri: "http://localhost:4649/callback",
    scope: "user:email",
    state,
    code_challenge,
    code_challenge_method,
  });

  const authUrl = `https://github.com/login/oauth/authorize?${params.toString()}`;
  await open(authUrl);
};
