import type { ProjectEntry } from "./projects";

export const SIDE_PROJECTS: ProjectEntry[] = [
  {
    id: "linux-dotfiles",
    title: {
      en: "Linux Configuration Files (.dotfiles)",
      pt: "Arquivos de Configuração Linux (.dotfiles)",
    },
    year: { en: "Ongoing", pt: "Contínuo" },
    highlights: {
      en: [
        "Personal Ubuntu desktop configuration files: i3-wm, polybar, rofi, dunst, and zsh with Starship.",
      ],
      pt: [
        "Arquivos pessoais de configuração do desktop Ubuntu: i3-wm, polybar, rofi, dunst e zsh com Starship.",
      ],
    },
    technologies: ["Linux", "i3-wm", "Polybar", "zsh", "Rofi", "Yazi"],
    github: "https://github.com/ThiiagoAC7/.config",
  },
  {
    id: "wezterm-config",
    title: {
      en: "WezTerm Configuration",
      pt: "Configuração do WezTerm",
    },
    year: { en: "Ongoing", pt: "Contínuo" },
    highlights: {
      en: [
        "My WezTerm configuration.",
      ],
      pt: [
        "Minha configuração do WezTerm.",
      ],
    },
    technologies: ["Lua", "WezTerm"],
    github: "https://github.com/ThiiagoAC7/wezterm",
  },
  {
    id: "wezterm-session-manager",
    title: {
      en: "WezTerm Session Manager",
      pt: "WezTerm Session Manager",
    },
    year: { en: "Ongoing", pt: "Contínuo" },
    highlights: {
      en: [
        "Fork of the original wezterm-session-manager with improvements to workspace saving, loading from saved workspaces, workspace deletion, and other workflow enhancements.",
      ],
      pt: [
        "Fork do wezterm-session-manager original com melhorias para salvamento, carregamento e exclusão de workspaces, além de outros aprimoramentos de fluxo de trabalho.",
      ],
    },
    technologies: ["Lua", "WezTerm"],
    github: "https://github.com/ThiiagoAC7/wezterm-session-manager",
  },
  {
    id: "neovim-config",
    title: {
      en: "Neovim Configuration",
      pt: "Configuração do Neovim",
    },
    year: { en: "Ongoing", pt: "Contínuo" },
    highlights: {
      en: [
        "Personal modular Neovim configuration managed with lazy.nvim, with LSP support, Treesitter highlighting, and more.",
      ],
      pt: [
        "Configuração pessoal e modular do Neovim gerenciada com lazy.nvim, com suporte a LSP, destaque de sintaxe com Treesitter e mais.",
      ],
    },
    technologies: ["Neovim", "Lua", "lazy.nvim"],
    github: "https://github.com/ThiiagoAC7/nvim",
  },
  {
    id: "pop-shell-fork",
    title: {
      en: "Pop Shell Fork (GNOME Tiling Extension)",
      pt: "Fork do Pop Shell (Extensão de Tiling do GNOME)",
    },
    year: { en: "Ongoing", pt: "Contínuo" },
    highlights: {
      en: [
        "Personal fork of pop-os/shell for GNOME 45–50 on Wayland, with independent secondary monitors, polling timers and unused subsystems removed, a rebuilt preferences UI, and fixes for display hotplug and cross-monitor sticky windows.",
      ],
      pt: [
        "Fork pessoal do pop-os/shell para GNOME 45–50 no Wayland, com monitores secundários independentes, remoção de timers de polling e subsistemas não utilizados, interface de preferências refeita e correções para hotplug de monitores e janelas fixadas entre telas.",
      ],
    },
    technologies: ["TypeScript", "GNOME Shell", "Wayland", "Mutter"],
    github: "https://github.com/ThiiagoAC7/shell",
  },
  {
    id: "r1-battery-extension",
    title: {
      en: "R1 Battery Extension (GNOME Shell)",
      pt: "Extensão R1 Battery (GNOME Shell)",
    },
    year: { en: "Ongoing", pt: "Contínuo" },
    highlights: {
      en: [
        "GNOME Shell extension that reads the battery frames pushed by the 2.4 GHz receiver of the Attack Shark R1 mouse and shows the percentage in the top bar.",
      ],
      pt: [
        "Extensão do GNOME Shell que lê os quadros de bateria enviados pelo receptor 2.4 GHz do mouse Attack Shark R1 e exibe a porcentagem na barra superior.",
      ],
    },
    technologies: ["GNOME Shell", "GJS", "JavaScript", "Linux", "udev"],
    github: "https://github.com/ThiiagoAC7/r1-battery-extension",
  },
];
