import ora from "ora";
import { credentials } from "../utils/config.js";
import chalk from "chalk";
import fs from "fs";
import path from "path";
import api from "../lib/axios.js";
import { transformKeysToSnakeCase } from "../utils/transformer.js";
import CliTable3 from "cli-table3";

export const listProfiles = async (options: any) => {
  const spinner = ora("Fetching profiles...").start();
  const token = credentials.get("accessToken");

  if (!token) {
    spinner.fail("Authentication required.");
    console.log(`Please run ${chalk.cyan("insighta login")} first.`);
    return;
  }

  try {
    const filteredEntries = Object.entries(options).filter(
      ([_, value]) => value !== undefined,
    );

    let activeFilters = transformKeysToSnakeCase(
      Object.fromEntries(filteredEntries) as Record<string, string>,
    );

    if (activeFilters.country) {
      activeFilters = { ...activeFilters, counttry_id: activeFilters.country };
    }

    const response = await api.get("/profiles", {
      params: { activeFilters },
      headers: {
        "X-API-Version": 1,
      },
    });

    const { data, page, limit, total, total_pages } = response.data;
    spinner.stop();
    if (data.length === 0) {
      console.log(chalk.yellow("No profiles found matching those filters."));
    } else {
      const fields = [
        "ID",
        "Name",
        "Gender",
        "Gender prob",
        "Age",
        "Age group",
        "Country ID",
        "Country Name",
        "Country prob",
        "Created At",
      ];
      const meta_table = new CliTable3({});
      meta_table.push([chalk.cyan("Total Records"), total]);
      meta_table.push([chalk.cyan("Total Pages"), total_pages]);
      meta_table.push([chalk.cyan("Current Page"), page]);
      meta_table.push([chalk.cyan("Limit"), limit]);

      const table = new CliTable3({
        head: fields.map((field) => chalk.cyan(field)),
        colWidths: [40, 18, 8, 8, 5, 8, 10, 10, 10, 26],
        wordWrap: true,
      });

      data.forEach((profile: any) => {
        table.push([
          profile.id || "N/A",
          profile.name || "Unknown",
          profile.gender || "N/A",
          profile.gender_probability || "N/A",
          profile.age?.toString() || "??",
          profile.age_group || "N/A",
          profile.country_id || "N/A",
          profile.country_name || "N/A",
          profile.country_probability || "N/A",
          profile.created_at || "N/A",
        ]);
      });

      console.log(meta_table.toString());
      console.log(table.toString());
    }
  } catch (error) {
    spinner.fail(chalk.red("An Error Occured while fecthing profiles"));
  }
};

export const getProfileById = async (id: string) => {
  const spinner = ora(`Fetching profile: ${id} `).start();
  const token = credentials.get("accessToken");

  if (!token) {
    spinner.fail("Authentication required.");
    console.log(`Please run ${chalk.cyan("insighta login")} first.`);
    return;
  }

  try {
    const response = await api.get(`/profiles/${id}`, {
      headers: {
        "X-API-Version": 1,
      },
    });

    const { data, page } = response.data;
    spinner.stop();
    if (data.length === 0) {
      console.log(chalk.yellow("No profiles found matching those filters."));
    } else {
      const table = new CliTable3();

      Object.entries(data).forEach((item: any) => {
        table.push([chalk.cyan(item[0]), item[1]]);
      });

      console.log(table.toString());
    }
  } catch (error) {
    spinner.fail(chalk.red("An Error Occured while fecthing profiles"));
  }
};

export const naturalLQ = async (query: string, options: any) => {
  const spinner = ora(`Searching for ${query}`).start();
  const token = credentials.get("accessToken");

  if (!token) {
    spinner.fail("Authentication required.");
    console.log(`Please run ${chalk.cyan("insighta login")} first.`);
    return;
  }

  try {
    const filteredEntries = Object.entries(options).filter(
      ([_, value]) => value !== undefined,
    );

    let activeFilters = transformKeysToSnakeCase(
      Object.fromEntries(filteredEntries) as Record<string, string>,
    );

    if (activeFilters.country) {
      activeFilters = { ...activeFilters, counttry_id: activeFilters.country };
    }

    const response = await api.get("/profiles/search", {
      params: { q: query, ...activeFilters },
      headers: {
        "X-API-Version": 1,
      },
    });

    const { data, page, limit, total, total_pages } = response.data;
    spinner.stop();
    if (data.length === 0) {
      console.log(chalk.yellow("No profiles found matching those filters."));
    } else {
      const fields = [
        "ID",
        "Name",
        "Gender",
        "Gender prob",
        "Age",
        "Age group",
        "Country ID",
        "Country Name",
        "Country prob",
        "Created At",
      ];
      const meta_table = new CliTable3({});
      meta_table.push([chalk.cyan("Total Records"), total]);
      meta_table.push([chalk.cyan("Total Pages"), total_pages]);
      meta_table.push([chalk.cyan("Current Page"), page]);
      meta_table.push([chalk.cyan("Limit"), limit]);

      const table = new CliTable3({
        head: fields.map((field) => chalk.cyan(field)),
        colWidths: [40, 18, 8, 8, 5, 8, 10, 10, 10, 26],
        wordWrap: true,
      });

      data.forEach((profile: any) => {
        table.push([
          profile.id || "N/A",
          profile.name || "Unknown",
          profile.gender || "N/A",
          profile.gender_probability || "N/A",
          profile.age?.toString() || "??",
          profile.age_group || "N/A",
          profile.country_id || "N/A",
          profile.country_name || "N/A",
          profile.country_probability || "N/A",
          profile.created_at || "N/A",
        ]);
      });

      console.log(meta_table.toString());
      console.log(table.toString());
    }
  } catch (error) {
    spinner.fail(chalk.red("An Error Occured while fecthing profiles"));
  }
};

export const exportCsv = async (options: any) => {
  const spinner = ora("Fetching profiles...").start();
  const token = credentials.get("accessToken");

  if (!token) {
    spinner.fail("Authentication required.");
    console.log(`Please run ${chalk.cyan("insighta login")} first.`);
    return;
  }

  try {
    const filteredEntries = Object.entries(options).filter(
      ([_, value]) => value !== undefined,
    );

    let activeFilters = transformKeysToSnakeCase(
      Object.fromEntries(filteredEntries) as Record<string, string>,
    );

    if (activeFilters.country) {
      activeFilters = { ...activeFilters, counttry_id: activeFilters.country };
    }
    const response = await api.get("/profiles/export", {
      params: {
        ...activeFilters,
        format: "csv",
      },
      headers: {
        "X-API-Version": 1,
        Accept: "text/csv",
      },
      responseType: "arraybuffer",
    });

    spinner.stop();

    const fileName = `profiles_${Date.now()}.csv`;
    const filePath = path.join(process.cwd(), fileName);

    fs.writeFileSync(filePath, response.data);

    console.log(chalk.green("CSV downloaded successfully!"));
    console.log(`Saved to: ${chalk.cyan(filePath)}`);
  } catch (error) {
    spinner.fail(
      chalk.red("An error occurred while fetching/downloading profiles"),
    );
  }
};

export const createProfile = async (options: any) => {
  const spinner = ora("Creating profile").start();
  const token = credentials.get("accessToken");

  if (!token) {
    spinner.fail("Authentication required.");
    console.log(`Please run ${chalk.cyan("insighta login")} first.`);
    return;
  }

  try {
    const response = await api.post(
      "/profiles",
      {
        name: options.name,
      },
      {
        headers: {
          "X-API-Version": 1,
        },
      },
    );

    const { data } = response.data;
    spinner.stop();
    if (data.length === 0) {
      console.log(chalk.yellow("No profiles found matching those filters."));
    } else {
      const table = new CliTable3();

      Object.entries(data).forEach((item: any) => {
        table.push([chalk.cyan(item[0]), item[1]]);
      });

      console.log(chalk.green("Profile Created successfully"));
      console.log(table.toString());
    }
  } catch (error) {
    spinner.fail(chalk.red("An Error Occured while fecthing profiles"));
  }
};
