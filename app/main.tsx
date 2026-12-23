import { hydrateRoot } from "react-dom/client";
import { Portfolio } from "./portfolio";
import type { Project } from "../lib/portfolio";
import "./globals.css";
import "./award.css";

const projects: Project[] = JSON.parse(document.getElementById("projects-data")!.textContent!);
hydrateRoot(document.getElementById("root")!, <Portfolio initialProjects={projects} />);
