import { defineNuxtPlugin } from "nuxt/app";

import { ChatfaqWidgetCustomElement } from "chatfaq-widget";
import "chatfaq-widget/style.css";

export default defineNuxtPlugin(() => {
    customElements.define("chatfaq-widget", ChatfaqWidgetCustomElement);
});
