export default interface IProgramItem {
    title: string;
    type: string;
    location: string;
    time: string;
    programImage: string;
    slug?: string; // if item has a slug it gets a link button in program to more info page.
    description?: string;
    host: {
        name: string;
        image: string;
    } | null;
}
