import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
import { contact } from "../../../services/contact";

const faqs = [
  {
    question: "How long is the delivery?",
    answer:
      "Delivery typically takes 2 days and a maximum of 4 days depending on location. If a delay exceeds this timeline, we provide a full refund.",
  },
  {
    question: "Are the farm produce organic?",
    answer:
      "Yes, all farm produce listed on Fwan is certified organic, quality-checked, and grown naturally by verified local farmers.",
  },
  {
    question: "Is Pickup available for buyers?",
    answer:
      "Yes! Pickup is available at designated central hubs or directly from selected farm locations depending on your order preferences.",
  },
  {
    question: "Are dehydrated foods available?",
    answer:
      "Yes, we offer a dedicated range of premium dehydrated farm products, preserved naturally to retain nutrients and flavor.",
  },
  {
    question: "Can a farmer review or update produce listings?",
    answer:
      "Absolutely. Farmers can log into their vendor dashboard at any time to update stock quantities, prices, descriptions, and media.",
  },
  {
    question: "Do you have a physical location?",
    answer:
      "Yes, our Central Logistics Hub and office headquarters are open for verified visits and partner inquiries. Contact us for direct directions.",
  },
];

const FAQ = () => (
  <section id='faq' className='scroll-mt-20 bg-canvas py-14 lg:py-24'>
    <div className='shell grid gap-8 lg:grid-cols-[2fr_3fr] lg:gap-16'>
      <div>
        <h2 className='text-[30px] font-bold leading-tight lg:text-[40px]'>Questions people ask us</h2>
        <p className='mt-4 leading-relaxed text-gray-600'>
          Can’t find your answer? Call us on{" "}
          <a href={contact.phoneHref} className='whitespace-nowrap font-semibold text-brand-dark underline underline-offset-4'>{contact.phone}</a>
          {" "}or see{" "}
          <Link to='/contactus' className='font-semibold text-brand-dark underline underline-offset-4'>other ways to reach us</Link>.
        </p>
      </div>

      <div className='divide-y divide-gray-200 border-y border-gray-200'>
        {faqs.map(({ question, answer }) => (
          <details key={question} name='faq' className='group'>
            <summary className='flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-[17px] font-semibold group-open:text-brand-dark lg:text-lg [&::-webkit-details-marker]:hidden'>
              {question}
              <Icon icon='lucide:chevron-down' width={24} height={24} className='shrink-0 text-brand transition-transform group-open:rotate-180' />
            </summary>
            <p className='max-w-[65ch] pb-6 leading-relaxed text-gray-600'>{answer}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export default FAQ;
