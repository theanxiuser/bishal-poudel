export interface Project {
  id: string
  title: string
  description: string
  tech: string[]
  githubUrl?: string
  liveUrl?: string
}

export const projects: Project[] = [
  {
    id: "flow-based-network-threat-detection",
    title: "Flow based Network Threat Detection using ANN and Socket in Real Time",
    description: "This research focuses on improving the detection of network threats,with a specific focus on Distributed Denial of Service (DDoS) attacks for testing, through LSTM model.",
    tech: ["DDoS", "LSTM", "Threat Detection", "Article"],
    liveUrl: "http://dx.doi.org/10.3126/jost.v4i2.78944"
  },
  {
    id: "terminal-like-portfolio",
    title: "Terminal Like Portfolio",
    description: "A portfolio website like terminal. Need to use by typing availale commands.",
    tech: ["Node.js", "TypeScript", "Terminal"],
    githubUrl: "https://github.com/theanxiuser/terminal-portfolio",
    liveUrl: "https://terminal.bishall.com.np"
  },
  {
    id: "what-influences-a-hacker-to-be-a-black-hat",
    title: "What Influences a Hacker to be a Black Hat?",
    description: "The paper concludes by highlighting the importance of understanding the human aspect of hacking in the evolving digital landscape.",
    tech: ["Hacker Culture", "Article"],
    liveUrl: "http://dx.doi.org/10.55162/MCET.06.215"
  },
  {
    id: "writups-writing-site",
    title: "Writups writing site",
    description: "Collaborative task management application with real-time updates and team features.",
    tech: ["Writups", "Zola"],
    githubUrl: "https://github.com/theanxiuser/writups",
    liveUrl: "https://writups.bishall.com.np"
  },
  {
    id: "medium-profile",
    title: "Medium Profile",
    description: "My some writings in medium.",
    tech: ["Medium"],
    liveUrl: "https://medium.com/@theanxiuser"
  }
]

export function getProjectById(id: string): Project | undefined {
  return projects.find((project) => project.id === id)
}