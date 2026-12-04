import HomeFollow from '../../../components/home-follow';
import Footer from '../../../components/footer';
import JsonLd from '../../../components/JsonLd';
import PoExample from '../../../components/PoExample';
import { Accent, PrimaryCta, SecondaryCta } from '../../../components/ui/Cta';
import { Block, DataTable, FaqList, LinkRows, PageHero } from '../../../components/ui/Page';
import { ORG_ID, breadcrumbNode, faqNode, graph, url } from '../../../lib/schema';

// Asked 2026-12-03: content that reaches the operations people who buy order-entry automation, instead of outreach.
// Keyword Planner (2026-11-03, US): "purchase order automation software" and "sales order management system" 500 a
// month each, "automated order entry systems" bids to $95. Built first as a live reader, then made a worked example
// the same day (no AI API key wanted): fixed sample orders with hand-written transcriptions, labelled as such, and
// the real checks and CSV running in the browser. No upload, so nothing a visitor has leaves their browser.

export const metadata = {
  title: 'Sales Order Automation Example: A Purchase Order, Step by Step',
  description:
    'Three sample purchase orders taken through sales order automation step by step: what gets read, how items, prices and customers are matched, what is held for a person and why, and the CSV for NetSuite.',
  alternates: { canonical: '/sales-order-automation/example/' },
};

const checks = [
  ['Item', 'Matched by your item number or the customer’s own part number, never guessed from the description.'],
  ['Price', 'Compared with the price list; a different price holds the line, a missing one uses the list price.'],
  ['Customer and ship-to', 'Found among your customers; the address on file is used when the PO gives none.'],
  ['PO number', 'Required, so the same order sent twice updates one sales order instead of creating two.'],
  ['Rental lines', 'Need a start and an end date before they can be billed.'],
  ['Anything unclear', '“Same as last time”, a date that could be read two ways: held with the question a person needs to ask.'],
];

const faqs = [
  {
    q: 'Can I try it on one of my own purchase orders?',
    a: 'Not on this page: it only uses the three sample orders, so nothing of yours is sent anywhere. Bring one to a free 30-minute call and we’ll walk it through the same steps against your own items and customers.',
  },
  {
    q: 'Why not let the AI match the items?',
    a: 'Because a guess that looks right is worse than a hold. The AI only copies what the document says; matching to items, prices and customers is done in code against your records, and anything that doesn’t match exactly goes to a person.',
  },
  {
    q: 'How does the CSV get into NetSuite?',
    a: 'Through NetSuite’s CSV Import Assistant for sales orders: map the columns to fields once and save the mapping. The external ID is the customer and PO number, so importing the same order again updates it. A production setup skips the file and creates the order through NetSuite’s API, held as pending approval when anything was flagged.',
  },
  {
    q: 'Can a live setup read scanned or faxed POs?',
    a: 'Usually, if the scan is legible: current AI models read the page as an image as well as its text. Handwriting and poor scans are where holds go up, which is why every order passes the same checks before it is saved.',
  },
];

export default function SalesOrderExamplePage() {
  return (
    <>
      <HomeFollow />
      <JsonLd
        data={graph(
          {
            '@type': 'WebPage',
            '@id': url('/sales-order-automation/example/#page'),
            name: 'Sales order automation example',
            url: url('/sales-order-automation/example/'),
            publisher: { '@id': ORG_ID },
          },
          breadcrumbNode([
            ['Home', '/'],
            ['Sales order automation', '/sales-order-automation/'],
            ['Example', '/sales-order-automation/example/'],
          ]),
          faqNode(faqs)
        )}
      />
      <div className="bg-canvas">
        <PageHero
          back={['/sales-order-automation/', 'Sales order automation']}
          eyebrow="Worked example · Three sample orders"
          title={<>From purchase order to <Accent>sales order.</Accent></>}
          lede="Pick a sample order and follow it through order-entry automation: what gets read off it, how it’s checked against items, prices and customers, and where it’s held for a person."
        />

        <Block index="01" label="Follow an order" wide>
          <PoExample />
        </Block>

        <Block index="02" label="What gets checked before anything is saved">
          <DataTable columns={['Check', 'What happens']} rows={checks} />
        </Block>

        <Block index="03" label="On your own orders" title={<>The same flow, on <Accent>your NetSuite.</Accent></>}>
          <p className="text-lg text-muted leading-relaxed max-w-3xl mb-10">
            In production the orders come from a shared inbox, the checks run against your own items, price levels and customers, and clean orders become
            sales orders while held ones wait in a queue with the reason. Each build starts with a free call and one order flow.
          </p>
          <div className="flex flex-wrap gap-3 mb-10">
            <PrimaryCta href="/call/">Book a free 30-min call</PrimaryCta>
            <SecondaryCta href="/sales-order-automation/">How sales order automation works</SecondaryCta>
          </div>
          <LinkRows
            items={[
              { href: '/ai-document-processing/', tag: 'Guide', title: 'AI document processing', body: 'Emailed orders and invoices read into your system and checked before they are saved.' },
              { href: '/edi/edi-850/', tag: 'Reference', title: 'EDI 850 purchase orders', body: 'When a customer can send EDI instead, there’s nothing to read.' },
            ]}
          />
        </Block>

        <Block index="04" label="Questions">
          <FaqList faqs={faqs} />
        </Block>
      </div>
      <Footer />
    </>
  );
}
