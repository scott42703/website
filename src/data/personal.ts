import type { Personal } from "./types";

export const personal: Personal = {
  name: "Scott Alessio",
  shortName: "Scott",
  title: "Failure Analysis Engineer",
  disciplines: [
    "Failure Analysis",
    "AI Rack Hardware",
    "Infrastructure",
    "Networking",
  ],
  location: "Paramus, NJ",
  email: "scott42703@gmail.com",

  phone: "(201) 615-0018",
  showPhone: false,

  linkedin: "https://www.linkedin.com/in/scott-alessio-4b1743287",
  github: null,
  website: null,

  resumePath: "/resume/Scott_Alessio_Resume.pdf",
  resumeFileName: "Scott_Alessio_Resume.pdf",

  summary:
    "Failure Analysis Engineer at AMD, working on Helios rack-scale AI systems and specializing in hardware-level failures in the GPU switch trays. B.S. in Computer Engineering, M.S. in Cyber Security and Privacy, and CompTIA Security+.",

  bio: [
    "I am a Failure Analysis Engineer at AMD, where I work on Helios, AMD's rack-scale AI platform. When a rack fails, my job is to find out why at the hardware level. I specialize in the GPU switch trays, the hardware that ties the GPUs across a rack together.",
    "A B.S. in Computer Engineering gave me the hardware and architecture side, and an M.S. in Cyber Security and Privacy gave me the systems and network side. At NJIT I led an eight-person research team that built an LLM-driven assistant for Cisco network device operations, and I have co-authored three peer-reviewed papers on prompt efficacy and LLM agents for network environments. Before AMD I worked on server and network hardware in Bloomberg's data centers.",
    "I am most at home tracing a fault to its root cause, whether that is a bad DIMM, a firmware regression, or a misconfigured ACL, and then writing it up so nobody has to solve it twice.",
  ],

  availability:
    "Based in Paramus and working on-site in Secaucus, NJ. Always glad to talk hardware, failure analysis, and AI infrastructure.",
};
