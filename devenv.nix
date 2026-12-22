{ pkgs, ... }:

{
  languages.javascript = {
    enable = true;
    package = pkgs.nodejs_22;

    npm = {
      enable = true;
      install.enable = true;
    };
  };

  languages.typescript.enable = true;

  packages = with pkgs; [
    astro-language-server
    prettier
  ];

  processes.astro.exec = "npm run dev";

  tasks = {
    "astro:build".exec = "npm run build";
  };
}
