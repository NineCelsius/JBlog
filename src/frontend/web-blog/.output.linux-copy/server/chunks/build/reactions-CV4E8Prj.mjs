var REACTION_OPTIONS = [
  {
    value: "\u{1F44D}",
    icon: "lucide:thumbs-up",
    labelKey: "interaction.reactions.like"
  },
  {
    value: "\u2764\uFE0F",
    icon: "lucide:heart",
    labelKey: "interaction.reactions.love"
  },
  {
    value: "\u{1F389}",
    icon: "lucide:party-popper",
    labelKey: "interaction.reactions.celebrate"
  },
  {
    value: "\u{1F525}",
    icon: "lucide:flame",
    labelKey: "interaction.reactions.fire"
  },
  {
    value: "\u{1F604}",
    icon: "lucide:smile",
    labelKey: "interaction.reactions.smile"
  },
  {
    value: "\u{1F64F}",
    icon: "lucide:hand-heart",
    labelKey: "interaction.reactions.thanks"
  },
  {
    value: "\u{1F4F7}",
    icon: "lucide:camera",
    labelKey: "interaction.reactions.camera"
  },
  {
    value: "\u{1F4A1}",
    icon: "lucide:lightbulb",
    labelKey: "interaction.reactions.idea"
  }
];
function reactionMeta(value) {
  return REACTION_OPTIONS.find((option) => option.value === value) ?? {
    value,
    icon: "lucide:smile",
    labelKey: "interaction.reactions.default"
  };
}

export { REACTION_OPTIONS as R, reactionMeta as r };
//# sourceMappingURL=reactions-CV4E8Prj.mjs.map
