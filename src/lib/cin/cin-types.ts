export type StateReferenceStatus = "current" | "historical" | "alternate";

export interface StateCodeMetadata {
  code: string;
  name: string;
  category: "State" | "Union Territory";
  status: StateReferenceStatus;
  notes: string;
  source: string;
}

export interface OwnershipCodeMetadata {
  code: string;
  description: string;
  broadCompanyType: string;
  governmentOwnership: string;
  notes?: string;
  source: string;
}
