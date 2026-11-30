import { describe, expect, it } from "vitest";
import { CTA_OFF_SECTION_IDS, removeCtaFromSections } from "~/page.server";

const CTA = "d8d06710-36cd-46d6-8a4b-ec36e813d677";

describe("removeCtaFromSections", () => {
  it("clears only the CTA text of the target section and keeps the section", () => {
    const input = {
      data: [
        {
          slug: "/angebote/expert-verkauf/",
          sections: [
            { collection: "ContentFeature", item: { id: "keep-1", text: "x" } },
            {
              collection: "ContentFeature",
              item: { id: CTA, text: "Hier geht's", link: "/marktwertrechner/", teaser: "Berechne", contentList: [{ text: "Spare wertvolle Zeit" }] },
            },
          ],
        },
      ],
    };
    const out = removeCtaFromSections(input);
    const sections = out.data[0].sections;
    expect(sections).toHaveLength(2);
    expect(sections[0].item.text).toBe("x");
    expect(sections[1].item.text).toBeNull();
    expect(sections[1].item.link).toBeNull();
    expect(sections[1].item.teaser).toBeNull();
    expect(sections[1].item.contentList).toEqual([{ text: "Spare wertvolle Zeit" }]);
    // input not mutated
    expect(input.data[0].sections[1].item.text).toBe("Hier geht's");
  });

  it("is a no-op without the target id and tolerates missing data", () => {
    const page = { data: [{ slug: "/x", sections: [{ item: { id: "a", text: "t" } }] }] };
    expect(removeCtaFromSections(page).data[0].sections[0].item.text).toBe("t");
    expect(removeCtaFromSections({ data: undefined }).data).toBeUndefined();
  });

  it("targets exactly the Directus id from the request", () => {
    expect([...CTA_OFF_SECTION_IDS]).toEqual([CTA]);
  });
});
