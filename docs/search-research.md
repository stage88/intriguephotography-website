# Intrigue Photography search and booking opportunities

13 December 2026 | NSW South Coast first, Canberra second

Start with Family. The clearest opportunity is to make one page that helps a
family choose a location, see a complete example and enquire about a date.
Use the [visual references](design-research.md) to keep the page spare.

## Fix the paths people already use

1. The [Facebook page](https://www.facebook.com/p/Intrigue-Photography-100045431628365/)
   links to `http://www.intriguephotography.com.au/`. The mobile and email
   match the website. The link failed to resolve locally and both
   [Google DNS](https://dns.google/resolve?name=www.intriguephotography.com.au&type=A)
   and Cloudflare returned NXDOMAIN. Change the Facebook destination to
   [https://intriguephotography.com.au/](https://intriguephotography.com.au/)
   (HTTP 200). As a separate infrastructure change, support both HTTP and
   HTTPS on www with a permanent redirect preserving the path and query.
   Verify the certificate and redirect before relying on it. Check old links
   from directories and social profiles too.
2. Google Search described a place to visit and buy prints for the query
   `Intrigue Photography & Gallery Nina Lange NSW`. The live About page and
   shared description still advertise this. Keep the name and logo. Remove
   the offer, verify the deployed copy and inspect the URLs in Search Console.
   Recheck the search result after recrawling. Google controls its summary.
3. The [Contact page](https://intriguephotography.com.au/contact/) shows a
   Meringo street address and map. Sam confirmed that Nina receives clients
   there. Keep the address and directions. Older directory results for the
   site's landline point to Wamboin. Check the landline before reusing it
   elsewhere. Use the matching mobile and email for enquiries.
4. [Instagram](https://www.instagram.com/nina_intriguephotography/) uses the
   existing brand. [Tilba Valley Winery](https://www.tilbavalley.com.au/weddings)
   credits that handle on several photographs. The credits inspected had no
   direct website link. A linked photo credit would give visitors a route to
   Nina's work. It is a potential partnership, with no outreach made.

## Local visibility

Google Search and Maps checks by name, Wamboin, Meringo and published
landline did not establish a matching Google Business Profile. Similar names
belonged to other businesses. A [Queanbeyan directory](https://www.starworks.com.au/best/photographers/queanbeyan)
lists the same name and landline. That is a lead for finding an older
listing, not proof of a current Google profile or its owner.

Check Nina's signed-in Google account for an existing profile before
[claiming or adding one](https://support.google.com/business/answer/2911778?hl=en).
Keep one accurate profile for the business. Check the Meringo location
against [Google's address guidelines](https://support.google.com/business/answer/3038177?hl=en)
before editing a listing. Confirm genuine service areas, category, availability,
contact details and the working website. Add current approved work and ask
clients for honest reviews. Google lists [relevance, distance and prominence](https://support.google.com/business/answer/7091?hl=en)
as local ranking factors.

## Google Australia snapshot

Signed-in desktop searches on 13 December 2026. The search location shown
was Googong, NSW. Town names were part of the queries. The first web result
excludes ads, AI summaries and local listings. The final column records the
businesses shown in Google's local results in order. Results can vary by
location, account and time. This sample does not measure search volume or
Nina's position from each town.

| Search | First web result | Local businesses |
| --- | --- | --- |
| family photographer Moruya NSW | [Kylie Verdouw, Family](https://www.kylieverdouw.com.au/family-photography-packages/) | Amy-lee, Kylie Verdouw, Sunbird |
| family photographer Narooma NSW | [Sunbird](https://www.sunbirdphotography.com.au/) | Amy-lee, Sunbird |
| newborn photographer Batemans Bay NSW | [Kylie Verdouw](https://www.kylieverdouw.com.au/) | Captured by Natalie, Kylie Verdouw, Stephanie Lauren Creative |
| maternity photographer Moruya NSW | [Book An Artist](https://bookanartist.co/photographers-moruya/maternity) | Amy-lee, Kylie Verdouw, Lucy Gordon |
| children portrait photographer Batemans Bay NSW | [Kylie Verdouw](https://www.kylieverdouw.com.au/) | Captured by Natalie, Kylie Verdouw, Amy-lee |
| wedding photographer Moruya NSW | [Ben Marden](https://benmarden.com.au/) | Sunbird, Amy-lee, EverWild Portraits |
| family photographer Canberra ACT | [Bel Combridge, About](https://www.belcombridgephotography.com/about-bel) | Sophie Shaw Photos, Jessica Kennedy Photography, Emma Eyre Photography |

Intrigue appeared in none of the local groups above. Kylie Verdouw led three
of six Coast web searches. Amy-lee led three local groups. Use both as
benchmarks. Their public pages show useful practices but cannot establish
which factors caused their rankings.

## What to adapt

| Priority | Evidence and recommendation |
| --- | --- |
| Family | [Kylie Verdouw](https://www.kylieverdouw.com.au/family-photography-packages/) connects named beaches, group sizes and packages. [Amy-lee](https://www.amy-leephotography.com.au/) gives extended families a distinct path. On the existing Family page, pair two contrasting locations Nina actually uses with a short note on who each suits. Explain what is included and how to ask about a date. |
| Newborn | [Kylie's newborn page](https://www.kylieverdouw.com.au/newborn-photography/) explains pace and setting. Answer when to enquire, where sessions happen, what happens if the baby needs a break and whether siblings can join. Link from Maternity. |
| Maternity | A marketplace led the Moruya search. [Amy-lee](https://www.amy-leephotography.com.au/) pairs maternity and newborn experience in a client's account. Try one local session story, preparation advice and a direct enquiry link. |
| Children | [Lucy Gordon](https://www.lucygordonphotography.com.au/) uses client feedback about patience with young children. Show how Nina works with a reluctant child and how a child portrait differs from a family session. Use only approved quotes and images. |
| Fine art | Preserve the artistic emphasis in the photography. No separate retail or visitor offering. |
| Weddings | [Ben Marden](https://benmarden.com.au/) gives concrete regional experience. [Sunbird](https://www.sunbirdphotography.com.au/) includes accounts of planning and location scouting. Keep Weddings last and use a real venue example if cleared. |
| Canberra | [Heartstory](https://www.heartstoryphotography.com.au/) lets clients browse by setting and by session type. Explain when Nina travels to Canberra on the relevant pages. Keep the Coast first. |

## Proposed checks for the redesign

- Preserve existing service URLs. Give each a distinctive title, heading,
  description, useful session details and enquiry action. Only add town
  pages where real work and local advice support them. Skip duplicated
  suburb pages. [Google ignores meta keywords](https://developers.google.com/search/docs/crawling-indexing/special-tags).
- The five collections display 148 JPEGs totalling about 75 MB on disk.
  The remaining 4.8 MB is a PNG excluded by the current file filter.
  Initial transfer size depends on which images load. Use responsive sizes, accurate
  aspect ratios and [descriptive image text](https://developers.google.com/search/docs/appearance/google-images)
  in place of filename labels. Check phone crops, loading and keyboard use.
- The live [sitemap](https://intriguephotography.com.au/sitemap.xml)
  returned 404. Add a sitemap containing the public canonical pages, exclude
  error pages and check indexing after deployment.
- GA4 property 317910590 reported no website data on 13 December.
  The live site passed a measurement ID to the Tag Manager loader. After
  releasing the [direct Analytics integration](https://nextjs.org/docs/app/guides/third-party-libraries#google-analytics),
  verify one page view on initial load and one per client navigation in
  Realtime or DebugView. Check [history-based measurement](https://support.google.com/analytics/answer/9216061?hl=en)
  before adding any manual events. Avoid recording contact details.
- Search Console was processing the newly verified domain. When available,
  record Australian queries, impressions, clicks, click-through rate and
  position by page. Split brand and non-brand searches, web and image
  results. Compare consecutive 28-day periods once there is enough data.
  Use [Analytics alongside Search Console](https://developers.google.com/search/docs/monitor-debug/google-analytics-search-console)
  for organic landing pages. Track phone and email taps separately from
  confirmed enquiries and bookings. Prioritise qualified family enquiries.
