// Portfolio notes are grounded in this application and prior supplied coursework.
// The reinforcement learning entry describes study topics, not a production product.
export const projects = [
  {
    id: "portfolio", title: "Personal portfolio", category: "Web", level: "Intermediate", rank: 1,
    description: "An accessible home for my work, with searchable projects, saved shortlists, and live GitHub repositories.",
    tags: ["HTML", "CSS", "JavaScript"], image: "assets/images/portfolio.svg",
    summary: "The final iteration of my personal portfolio, bringing the earlier JavaScript assignment into a complete web application.",
    notes: [
      ["The challenge", "Make a small, dependency-free website feel complete while keeping it readable, responsive, and easy to maintain."],
      ["How it works", "A single project dataset drives search, category and level filters, sorting, and case studies. Theme, filters, and saved project IDs are stored locally when storage is available."],
      ["A design decision", "Project content and calculation logic are separate from DOM updates. This makes important behavior testable without a browser."],
      ["Next step", "Connect a verified contact destination and add more project source links as work becomes public."]
    ], link: "https://github.com/mahdialhashem1", linkLabel: "View GitHub profile"
  },
  {
    id: "reinforcement", title: "Learning intelligent agents", category: "Python", level: "Advanced", rank: 2,
    description: "Coursework exploring Markov decision processes, value iteration, and how agents learn from rewards.",
    tags: ["Python", "MDPs", "Reinforcement learning"], image: "assets/images/agents.svg",
    summary: "A coursework study area connecting Markov decision processes with reinforcement learning. This entry is a learning overview; the coursework source is not published by this portfolio.",
    notes: [
      ["The problem", "An agent must choose actions under uncertainty. An immediate reward can differ from the long-term value of an action."],
      ["The concepts", "Value iteration uses a transition model to improve state values. Q-learning updates action values from observed experiences."],
      ["The connection", "Both approaches balance immediate reward with discounted future value, but differ in whether a model of transitions is available."],
      ["What to explore", "How discount rate, exploration, and learning rate change the behavior of a learning agent."]
    ], link: "#lab", linkLabel: "Try the interactive lab"
  },
  {
    id: "networking", title: "The subnetting lab", category: "Networks", level: "Beginner", rank: 3,
    description: "A hands-on IPv4 calculator that explains network boundaries, usable ranges, and address bits.",
    tags: ["JavaScript", "IPv4", "Binary"], image: "assets/images/network.svg",
    summary: "An interactive learning tool built into this portfolio. It turns a CIDR address into a visual network breakdown.",
    notes: [
      ["The challenge", "Subnet rules are easy to memorize without understanding where address ranges come from."],
      ["How it works", "The host-bit count determines a block size. Dividing the numeric IPv4 address by that block size identifies the containing network."],
      ["The edge cases", "The calculator handles /0 and /32 explicitly. A /31 follows the point-to-point convention where both endpoint addresses are usable."],
      ["Try it", "Compare a /24 with a /28, then try a /31 link and /32 host. The highlighted bits show how the prefix changes."]
    ], link: "#lab", linkLabel: "Open the subnetting lab"
  }
];
