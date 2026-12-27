import { useEffect, useRef, type MouseEvent } from "react";
import Link from "next/link";
import { WhatsAppIcon } from "@/app/_components/WhatsAppIcon";
import type { SentOrder } from "@/components/checkout/useSentOrder";
import { vendorsName } from "@/lib/order-receipt";

// What the shopper does next, on the page after checkout (18.4):
//
//   first    "press send in WhatsApp", with a button to say it is sent
//   then     "waiting for the shop to confirm", with a way into the chat
//
// The words and buttons are the same in every template. Each one passes its own
// class lists, so they look like the rest of its website.
//
// Used inside the order pages, which are Client Components.

/** How long after "I have sent it" a second press still belongs to it. */
const doublePressMs = 800;

export type SentOrderMessageStyles = {
  heading: string;
  text: string;
  /** Around the two buttons. */
  buttons: string;
  mainButton: string;
  secondButton: string;
  /** The small words under the buttons, and the link in them. */
  note: string;
  link: string;
};

type SentOrderMessageProps = {
  sent: SentOrder;
  /** Where "Continue shopping" leads. */
  shopHref: string;
  /** What this website calls the cart. */
  cartName: "cart" | "basket" | "bag";
  /** "h2" where the page already has a title above this. */
  headingTag?: "h1" | "h2";
  styles: SentOrderMessageStyles;
};

export function SentOrderMessage({
  sent,
  shopHref,
  cartName,
  headingTag: Heading = "h1",
  styles,
}: SentOrderMessageProps) {
  const { request, isSent, orderHref, chatHref, confirmSent } = sent;
  const vendors = vendorsName(request.orders);
  const isOneShop = request.orders.length === 1;

  // The button that was pressed is gone, on arriving here and after "I have
  // sent it", so the page goes to its top, and the keyboard and screen readers
  // to the heading.
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    heading.current?.focus();
  }, [isSent]);

  // "Continue shopping" takes the place of "I have sent it", so a quick double
  // press must not leave the page.
  function ignoreDoublePress(event: MouseEvent) {
    const sentAt = Date.parse(request.sentAt ?? "");
    if (Date.now() - sentAt < doublePressMs) {
      event.preventDefault();
    }
  }

  return (
    <div>
      <Heading ref={heading} tabIndex={-1} className={`${styles.heading} focus:outline-none`}>
        {isSent ? `Waiting for ${vendors} to confirm` : "One step left: press send in WhatsApp"}
      </Heading>
      <p className={styles.text}>
        {!isSent && `Your order for ${vendors} is written out there. Press send, then come back to this page.`}
        {isSent &&
          `${isOneShop ? `${vendors} replies` : "You get a reply"} in your WhatsApp chat. Nothing is final until then.`}
      </p>

      <div className={styles.buttons}>
        <a
          href={isSent ? chatHref : orderHref}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.mainButton}
        >
          <WhatsAppIcon className="size-5 shrink-0" />
          {isSent ? "Continue in WhatsApp" : "Open WhatsApp again"}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        {!isSent && (
          <button type="button" onClick={confirmSent} className={styles.secondButton}>
            I have sent it
          </button>
        )}
        {isSent && (
          <Link href={shopHref} onClick={ignoreDoublePress} className={styles.secondButton}>
            Continue shopping
          </Link>
        )}
      </div>

      {!isSent && request.isFromBag && (
        <p className={styles.note}>
          Pressing &ldquo;I have sent it&rdquo; also takes these items out of your {cartName}.
        </p>
      )}
      {isSent && (
        <p className={styles.note}>
          Not sent after all?{" "}
          <a href={orderHref} target="_blank" rel="noopener noreferrer" className={styles.link}>
            Open the order again
          </a>
        </p>
      )}
    </div>
  );
}

type NoSentOrderProps = {
  /** Whose chat the order is in. Left out on the marketplace. */
  shopName?: string;
  shopHref: string;
  headingTag?: "h1" | "h2";
  styles: Pick<SentOrderMessageStyles, "heading" | "text" | "mainButton">;
};

/** Nothing is saved, so after a refresh there is no order to show. */
export function NoSentOrder({
  shopName,
  shopHref,
  headingTag: Heading = "h1",
  styles,
}: NoSentOrderProps) {
  return (
    <div>
      <Heading className={styles.heading}>There is no order to show</Heading>
      <p className={styles.text}>
        An order shows here right after you send it. If you have sent one, you will find it in your
        WhatsApp chat{shopName !== undefined && ` with ${shopName}`}.
      </p>
      <Link href={shopHref} className={`${styles.mainButton} mt-7`}>
        {shopName === undefined ? "Browse the marketplace" : "Go to the shop"}
      </Link>
    </div>
  );
}
