import { describe, expect, it } from "vitest";
import { filterHiddenSections, HIDDEN_SECTION_IDS } from "~/page.server";

const HIDDEN = "d8d06710-36cd-46d6-8a4b-ec36e813d677";

describe("filterHiddenSections", () => {
  it("removes only the Marktwert section and keeps the rest in order", () => {
    const input = {
      data: [
        {
          slug: "/angebote/expert-verkauf/",
          sections: [
            { collection: "ContentFeature", item: { id: "keep-1" } },
            { collection: "ContentFeature", item: { id: HIDDEN } },
            { collection: "Hero", item: { id: "keep-2" } },
          ],
        },
      ],
    };
    const out = filterHiddenSections(input);
    expect(out.data[0].sections.map((s) => s.item.id)).toEqual([
      "keep-1",
      "keep-2",
    ]);
    // input is not mutated
    expect(input.data[0].sections).toHaveLength(3);
  });

  it("is a no-op for pages without the hidden id and tolerates missing data", () => {
    const page = { data: [{ slug: "/x", sections: [{ item: { id: "a" } }] }] };
    expect(filterHiddenSections(page).data[0].sections).toHaveLength(1);
    expect(filterHiddenSections({ data: undefined }).data).toBeUndefined();
  });

  it("hides exactly the Directus id from the request", () => {
    expect([...HIDDEN_SECTION_IDS]).toEqual([HIDDEN]);
  });
});
