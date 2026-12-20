import js from "@eslint/js";
import globals from "globals";
import json from "@eslint/json";
import shell from "@eslint/shell";
import docker from "@eslint/docker";
import { defineConfig } from "eslint/config";

export default defineConfig([
  { files: ["**/*.{js,mjs,cjs}"], plugins: { js }, extends: ["js/recommended"], languageOptions: { globals: globals.node } },
  { files: ["**/*.js"], languageOptions: { sourceType: "commonjs" } },
  { files: ["**/*.json"], plugins: { json }, language: "json/json", extends: ["json/recommended"] },
  { files: ["**/*.sh", "**/*.bash"], plugins: { shell }, language: "shell/bash", extends: ["shell/recommended"] },
  { files: ["**/Dockerfile", "**/Dockerfile.*", "**/*.dockerfile", "**/Containerfile"], plugins: { docker }, language: "docker/dockerfile", extends: ["docker/recommended"] },
]);
