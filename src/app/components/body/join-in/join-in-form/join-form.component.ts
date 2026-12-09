import { ChangeDetectionStrategy, Component, computed, effect, input, output, untracked } from "@angular/core";
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { Block } from "../../../../core/model/component-dto";
import { FormFieldDefinition } from "../../../../core/model/join-in-dto";


@Component({
    selector: 'join-form',
    imports: [ReactiveFormsModule],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './join-form.component.html',
    styleUrl: './join-form.component.scss',
})
export class JoinInFormComponent {
    readonly jobNames = input.required<string[]>();
    readonly preselectedJob = input.required<string | null>();
    readonly closeForm = output<void>();
    readonly formBlocks = input<Block[]>([]);

    readonly applicationForm = new FormGroup<Record<string, FormControl>>({});

    readonly formTitle = computed(() => {
        const block = this.formBlocks().find(block => block.htmlTag === 'h2');
        return block?.content ?? '';
    });

    readonly formDescription = computed(() => {
        const block = this.formBlocks().find(
            block => block.htmlTag === 'p' && !block.properties?.['inputType']
        );
        return block?.content ?? '';
    });

    readonly submitButtonText = computed(() => {
        const block = this.formBlocks().find(block => block.htmlTag === 'a');
        return block?.content ?? '';
    });

    readonly formFields = computed<FormFieldDefinition[]>(() => {
        const fields = this.formBlocks()
            .filter(block => block.properties?.['inputType'])
            .map(block => ({
                key: block.key,
                label: block.content ?? '',
                inputType: block.properties['inputType'] as string,
                required: block.properties['required'] !== 'false',
                order: block.order,
            }));
        return fields;
    });

    constructor() {
        effect(() => {
            const fields = this.formFields();
            if (fields.length === 0) return;

            untracked(() => {
                for (const field of fields) {
                    if (!this.applicationForm.contains(field.key)) {
                        const validators = field.required ? [Validators.required] : [];

                        if (field.inputType === 'email') {
                            validators.push(Validators.email);
                            validators.push(Validators.maxLength(254));
                        }

                        if (field.inputType === 'tel') {
                            validators.push(Validators.minLength(7));
                            validators.push(Validators.maxLength(15));
                            validators.push(Validators.pattern(/^\+?[0-9\s\-()]+$/));
                        }

                        this.applicationForm.addControl(
                            field.key,
                            new FormControl('', validators)
                        );
                    }
                }
            });
        });

        effect(() => {
            const job = this.preselectedJob();
            const names = this.jobNames();
            const selectField = this.formFields().find(field => field.inputType === 'select');

            if (job && names.length > 0 && selectField && this.applicationForm.contains(selectField.key)) {
                this.applicationForm.get(selectField.key)?.setValue(job);
            }
        });
    }

    submitByEmail(): void {
        if (this.applicationForm.invalid) {
            this.applicationForm.markAllAsTouched();
            return;
        }

        const formData = this.applicationForm.getRawValue();

        const bodyParts: string[] = [];
        for (const field of this.formFields()) {
            const value = formData[field.key] ?? '';
            if (value) {
                bodyParts.push(value);
            }
        }

        const selectField = this.formFields().find(field => field.inputType === 'select');
        const jobValue = selectField ? formData[selectField.key] : '';

        const subject = encodeURIComponent(`Candidatura: ${jobValue}`);
        const body = encodeURIComponent(bodyParts.join('\n'));

        const mailtoLink = `mailto:rrhh@ljconstrutic.com?subject=${subject}&body=${body}`;
        window.open(mailtoLink, '_blank');
    }
}