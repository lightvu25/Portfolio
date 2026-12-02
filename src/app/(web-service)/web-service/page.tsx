import { WebServiceContact } from "@/components/web-service/WebServiceContact";
import { WebServiceIntro } from "@/components/web-service/WebServiceIntro";
import { WebServicePricing } from "@/components/web-service/WebServicePricing";
import { WebServiceProducts } from "@/components/web-service/WebServiceProducts";

export default function WebServiceHomePage() {
  return (
    <>
      <WebServiceIntro />
      <WebServiceProducts />
      <WebServicePricing />
      <WebServiceContact />
    </>
  );
}
