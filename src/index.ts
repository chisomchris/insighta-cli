#!/usr/bin/env node
import { program } from "commander";
import { login, whoami } from "./commands/auth.js"; // Note the .js extension for NodeNext
import {
  createProfile,
  exportCsv,
  getProfileById,
  listProfiles,
  naturalLQ,
} from "./commands/profiles.js";
import chalk from "chalk";

program.name("insighta").description("Insighta Labs+ CLI").version("1.0.0");

program.command("login").description("Login via GitHub").action(login);

program
  .command("whoami")
  .description("Display the currently logged-in user")
  .action(whoami);

const profiles = program
  .command("profiles")
  .description("Manage and view profiles");

// --- LIST COMMAND ---
profiles
  .command("list")
  .description("List all profiles with optional filters")
  .option("-g, --gender <type>", "Filter by gender (male/female)")
  .option("-c, --country-id <code >", "Filter by country code (e.g., NG)")
  .option("--age-group <group>", "Filter by age group (adult/minor)")
  .option("--min-age <age>", "Minimum age", parseInt)
  .option("--max-age <age>", "Maximum age", parseInt)
  .option("--sort-by <field>", "Field to sort by", "created_at")
  .option("--order <direction>", "Sort order (asc/desc)", "asc")
  .option("-p, --page <number>", "Page number", parseInt, undefined)
  .option("-l, --limit <number>", "Results per page", parseInt, undefined)
  .action(listProfiles);

// --- GET COMMAND ---
profiles
  .command("get <id>")
  .description("Get details of a specific profile by ID")
  .action(getProfileById);

// --- SEARCH COMMAND ---
profiles
  .command("search <query>")
  .description("Search profiles using natural language")
  .option("-g, --gender <type>", "Filter by gender (male/female)")
  .option("-c, --country-id <code >", "Filter by country code (e.g., NG)")
  .option("--age-group <group>", "Filter by age group (adult/minor)")
  .option("--min-age <age>", "Minimum age", parseInt)
  .option("--max-age <age>", "Maximum age", parseInt)
  .option("--sort-by <field>", "Field to sort by", "created_at")
  .option("--order <direction>", "Sort order (asc/desc)", "asc")
  .option("-p, --page <number>", "Page number", parseInt, undefined)
  .option("-l, --limit <number>", "Results per page", parseInt, undefined)
  .action(naturalLQ);

// --- CREATE COMMAND ---
profiles
  .command("create")
  .description("Create a new profile")
  .requiredOption("-n, --name <name>", "Full name of the profile")
  .action(createProfile);

// --- EXPORT COMMAND ---
profiles
  .command("export")
  .description("Export profiles to a file")
  .option("-f, --format <format>", "Export format (csv/json)", "csv")
  .option("-g, --gender <type>", "Filter by gender (male/female)")
  .option("-c, --country <code >", "Filter by country code (e.g., NG)")
  .option("--age-group <group>", "Filter by age group (adult/minor)")
  .option("--min-age <age>", "Minimum age", parseInt)
  .option("--max-age <age>", "Maximum age", parseInt)
  .option("--sort-by <field>", "Field to sort by", "created_at")
  .option("--order <direction>", "Sort order (asc/desc)", "asc")
  .option("-p, --page <number>", "Page number", parseInt, undefined)
  .option("-l, --limit <number>", "Results per page", parseInt, undefined)
  .action(exportCsv);

program.parse();
