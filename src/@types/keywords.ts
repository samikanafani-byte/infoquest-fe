export type KeywordItem = {
    keyword: string;
    category: string;
    viewpoint: string | null;
    component_keywords: string[];
    proof?: string;
}

export type Keywords =  {
    list_of_keywords: KeywordItem[];
}
