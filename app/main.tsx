import { hydrateRoot } from "react-dom/client";
import { Portfolio } from "./portfolio";
import { starterProjects } from "../lib/portfolio";
import "./globals.css";
import "./award.css";

hydrateRoot(document.getElementById("root")!, <Portfolio initialProjects={starterProjects} />);
