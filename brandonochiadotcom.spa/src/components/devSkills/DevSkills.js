import React, { Component } from 'react';
import StackIcon from "tech-stack-icons";

export class DevSkills extends Component {

    backendLogos = ["c#", "net", "nodejs", "typescript", "python"];

    frontendLogos = [
        "angular",
        "react",
        "js",
        "typescript",
        "bootstrap5",
        "sass",
        "html5",
        "css3",
        "jquery"
    ];

    databaseLogs = ["sqldeveloper", "postgresql"];

    cloudLogos = ["aws", "azure", "git", "github", "nuget"];

    ideLogos = ["visualstudio", "vscode"];

    randomLogos = ["copilotgithub", "claude", "figma"];

    allLogos = [
        ...this.backendLogos,
        ...this.databaseLogs,
        ...this.frontendLogos,
        ...this.cloudLogos,
        ...this.ideLogos
    ];

    render() {
        return (
            <div>
                {this.allLogos.map((logo) => (
                    <StackIcon variant="dark" style={{ width: 200, height: 200 }} name={logo} />
                ))}
            </div>
        );
    }
}