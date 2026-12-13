// ds-page-plan: docs/plans/pages/Home.md 9164a958d271f991539c5c784613d351aff555e138c5066bbba672e0420d5ebe
import { BreadcrumbTrail } from "@/components/BreadcrumbTrail";
import { Callout } from "@/components/Callout";
import { Card } from "@/components/Card";
import { DiscountCallout } from "@/components/DiscountCallout";
import { Navigation } from "@/components/Navigation";
import { PaymentCard } from "@/components/PaymentCard";
import { Text } from "@/components/Text";
import "./BookingConfirmationPage.css";

export default function BookingConfirmationPage() {

  return (<main className="page-BookingConfirmation"><div className="page-BookingConfirmation__navigation" data-section="navigation"><Navigation key="navigation-bar" logoHref={"/"} sticky={true}></Navigation></div><section className="page-BookingConfirmation__trail" data-section="trail"><BreadcrumbTrail key="page-trail" items={[{"label":"Home","href":"/"},{"label":"Listing Detail"},{"label":"Booking Confirmation"}]}></BreadcrumbTrail></section><section className="page-BookingConfirmation__header" data-section="header"><Text key="page-title" as={"h1"} variant={"title"}>{"Confirm and pay"}</Text></section><section className="page-BookingConfirmation__left" data-section="left"><DiscountCallout key="discount-callout">{"Get $200 USD in Airbnb credit after your stay"}</DiscountCallout><PaymentCard key="pay-card-1" appearance={"raised"} step={1} title={"Choose when to pay"} options={[{"value":"now","label":"Pay $2,000 USD now"},{"value":"klarna","label":"Pay in 4 payments with Klarna","description":"4 payments of $500 every 2 weeks for 6 weeks. Interest free.","linkLabel":"More Info"}]} defaultSelected={"now"} actionLabel={"Next"}></PaymentCard><PaymentCard key="pay-card-2" appearance={"outlined"} step={2} title={"Add a payment method"}></PaymentCard><PaymentCard key="pay-card-3" appearance={"outlined"} step={3} title={"Review your reservation"}></PaymentCard></section><section className="page-BookingConfirmation__side" data-section="side"><Callout key="popular-callout" icon={"clock"} title={"this is a popular find"}>{"Hope’s place on Airbnb is being browsed by other guests."}</Callout><Card key="reservation-card" cardType={"reservation"} listingType={"Entire cabin"} title={"Glacier Pines Cabin (New Hot Tub Installed!)"} rating={"4.66"} reviewCount={"(110 reviews)"} superhost={true} priceLines={[{"label":"500 x 5 nights","amount":"$2,500"},{"label":"Long stay discount","amount":"$2,500"},{"label":"Cleaning fee","amount":"$200"},{"label":"Service fee","amount":"$0"}]} totalLabel={"Total (USD)"} total={"$2,400"}></Card></section></main>);
}
