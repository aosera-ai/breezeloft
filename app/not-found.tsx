import { Action, PageIntro } from "./ui";

export default function NotFound() {
  return (
    <PageIntro label="Breeze Loft · 404" title={<>Page <em>not found.</em></>}>
      <p>The page may have moved. You can find the houses and plan your stay from the homepage.</p>
      <Action href="/">Back to Breeze Loft</Action>
    </PageIntro>
  );
}
