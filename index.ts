#!/usr/bin/env ts-node

import { features } from "web-features";
import { Command } from "commander";

const program = new Command();

program
  .name("baseline-buddy")
  .description("CLI tool to check if web features are safe to use")
  .version("1.0.0");

program
  .command("check <feature>")
  .description("Check if a web feature is Baseline safe")
  .action((feature) => {
    const f = features.find(f => f.name.toLowerCase() === feature.toLowerCase());
    if (!f) {
      console.log(`❌ Feature "${feature}" not found in Baseline data.`);
      return;
    }
    if (f.status.baseline) {
      console.log(`✅ ${f.name} is part of Baseline and safe to use.`);
    } else {
      console.log(`⚠️ ${f.name} is not yet Baseline safe.`);
    }
  });

program.parse(process.argv);

