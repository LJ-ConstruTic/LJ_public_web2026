import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component, input } from "@angular/core";
import { TeamHeader, TeamMember } from "../../../core/model/team-dto";

@Component({
    selector: "team",
    standalone: true,
    imports: [CommonModule],
    providers: [],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './team.component.html',
    styleUrls: ['./team.component.scss']
})
export class TeamComponent {
    readonly header = input.required<TeamHeader>();
    readonly members = input.required<TeamMember[]>();
}
