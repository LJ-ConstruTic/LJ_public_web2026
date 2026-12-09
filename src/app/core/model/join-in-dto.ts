
export interface JoinHeader {
    title: string;
    description: string;
    buttonText: string;
}

export interface JoinVacancy {
    id: string;
    area: string;
    title: string;
    description: string;
}

export interface FormFieldDefinition {
    key: string;
    label: string;
    inputType: string;
    required: boolean;
    order: number;
}