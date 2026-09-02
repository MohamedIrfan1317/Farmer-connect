import { Language, ProductCategory } from '../types';
import { storageService } from './storageService';

export type IVRState =
  | 'IDLE'
  | 'CALLING'
  | 'LANGUAGE_SELECT'
  | 'MAIN_MENU'
  | 'LIST_PRODUCE_CATEGORY'
  | 'LIST_PRODUCE_QUANTITY'
  | 'LIST_PRODUCE_PRICE'
  | 'LIST_PRODUCE_CONFIRM'
  | 'CHECK_ORDERS'
  | 'CHECK_STOCK'
  | 'HEAR_PRICES'
  | 'SUPPORT_CONNECT'
  | 'CALL_ENDED';

export interface IVRResponse {
  state: IVRState;
  promptText: {
    ta: string;
    en: string;
    hi: string;
  };
  options: {
    key: string;
    label: {
      ta: string;
      en: string;
      hi: string;
    };
  }[];
  actionResult?: string;
}

export class IVRService {
  private currentState: IVRState = 'IDLE';
  private selectedLanguage: Language = 'ta';
  private tempProduceDraft: {
    category?: ProductCategory;
    name?: string;
    quantity?: number;
    expectedPrice?: number;
  } = {};

  public startCall(): IVRResponse {
    this.currentState = 'LANGUAGE_SELECT';
    this.tempProduceDraft = {};

    return {
      state: 'LANGUAGE_SELECT',
      promptText: {
        ta: 'à®ªà®¾à®°à¯à®®à®°à¯à®•à®©à¯†à®•à¯à®Ÿà¯ à®‡à®²à®µà®š à®¤à¯Šà®²à¯ˆà®ªà¯‡à®šà®¿ à®šà¯‡à®µà¯ˆà®•à¯à®•à¯ à®¨à®²à¯à®µà®°à®µà¯. à®¤à®®à®¿à®´à¯à®•à¯à®•à¯ 1, à®†à®™à¯à®•à®¿à®²à®¤à¯à®¤à®¿à®±à¯à®•à¯ 2, à®‡à®¨à¯à®¤à®¿à®•à¯à®•à¯ 3 à® à®…à®´à¯à®¤à¯à®¤à®µà¯à®®à¯.',
        en: 'Welcome to FarmerConnect Toll-Free Voice Service. Press 1 for Tamil, Press 2 for English, Press 3 for Hindi.',
        hi: 'à¤«à¤¾à¤°à¥à¤®à¤°à¤•à¤¨à¥‡à¤•à¥à¤Ÿ à¤Ÿà¥‹à¤²-à¤«à¥à¤°à¥€ à¤µà¥‰à¤¯à¤¸ à¤¸à¥‡à¤µà¤¾ à¤®à¥‡à¤‚ à¤†à¤ªà¤•à¤¾ à¤¸à¥à¤µà¤¾à¤—à¤¤ à¤¹à¥ˆà¥¤ à¤¤à¤®à¤¿à¤² à¤•à¥‡ à¤²à¤¿à¤ 1, à¤…à¤‚à¤—à¥à¤°à¥‡à¤œà¥€ à¤•à¥‡ à¤²à¤¿à¤ 2, à¤¹à¤¿à¤‚à¤¦à¥€ à¤•à¥‡ à¤²à¤¿à¤ 3 à¤¦à¤¬à¤¾à¤à¤‚à¥¤',
      },
      options: [
        { key: '1', label: { ta: 'à®¤à®®à®¿à®´à¯', en: 'Tamil', hi: 'à¤¤à¤®à¤¿à¤²' } },
        { key: '2', label: { ta: 'à®†à®™à¯à®•à®¿à®²à®®à¯', en: 'English', hi: 'à¤…à¤‚à¤—à¥à¤°à¥‡à¤œà¥€' } },
        { key: '3', label: { ta: 'à®‡à®¨à¯à®¤à®¿', en: 'Hindi', hi: 'à¤¹à¤¿à¤‚à¤¦à¥€' } },
      ],
    };
  }

  public handleKeyPress(key: string): IVRResponse {
    switch (this.currentState) {
      case 'LANGUAGE_SELECT': {
        if (key === '1') this.selectedLanguage = 'ta';
        else if (key === '2') this.selectedLanguage = 'en';
        else if (key === '3') this.selectedLanguage = 'hi';
        else this.selectedLanguage = 'ta';

        storageService.setLanguage(this.selectedLanguage);
        this.currentState = 'MAIN_MENU';

        return {
          state: 'MAIN_MENU',
          promptText: {
            ta: 'à®®à¯à®¤à®©à¯à®®à¯ˆ à®®à¯†à®©à¯: à®µà®¿à®³à¯ˆà®ªà¯Šà®°à¯à®³à¯ˆ à®µà®¿à®±à¯à®• 1, à®‰à®™à¯à®•à®³à¯ à®†à®°à¯à®Ÿà®°à¯à®•à®³à¯ˆ à®…à®±à®¿à®¯ 2, à®‡à®°à¯à®ªà¯à®ªà¯ˆ à®…à®±à®¿à®¯ 3, à®šà®¨à¯à®¤à¯ˆ à®µà®¿à®²à¯ˆà®¯à¯ˆ à®•à¯‡à®Ÿà¯à®• 4, à®µà®¾à®Ÿà®¿à®•à¯à®•à¯ˆà®¯à®¾à®³à®°à¯ à®‰à®¤à®µà®¿à®•à¯à®•à¯ 5 à® à®…à®´à¯à®¤à¯à®¤à®µà¯à®®à¯.',
            en: 'Main Menu: Press 1 to List Produce, Press 2 to Check Orders, Press 3 to Check Stock, Press 4 to Hear Mandi Prices, Press 5 for Customer Support.',
            hi: 'à¤®à¥à¤–à¥à¤¯ à¤®à¥‡à¤¨à¥‚: à¤«à¤¸à¤² à¤¦à¤°à¥à¤œ à¤•à¤°à¤¨à¥‡ à¤•à¥‡ à¤²à¤¿à¤ 1 à¤¦à¤¬à¤¾à¤à¤‚, à¤…à¤ªà¤¨à¥‡ à¤‘à¤°à¥à¤¡à¤° à¤œà¤¾à¤¨à¤¨à¥‡ à¤•à¥‡ à¤²à¤¿à¤ 2 à¤¦à¤¬à¤¾à¤à¤‚, à¤¸à¥à¤Ÿà¥‰à¤• à¤œà¤¾à¤¨à¤¨à¥‡ à¤•à¥‡ à¤²à¤¿à¤ 3 à¤¦à¤¬à¤¾à¤à¤‚, à¤®à¤‚à¤¡à¥€ à¤­à¤¾à¤µ à¤¸à¥à¤¨à¤¨à¥‡ à¤•à¥‡ à¤²à¤¿à¤ 4 à¤¦à¤¬à¤¾à¤à¤‚, à¤•à¤¸à¥à¤Ÿà¤®à¤° à¤•à¥‡à¤¯à¤° à¤•à¥‡ à¤²à¤¿à¤ 5 à¤¦à¤¬à¤¾à¤à¤‚à¥¤',
          },
          options: [
            { key: '1', label: { ta: '1: à®µà®¿à®³à¯ˆà®ªà¯Šà®°à¯à®³à¯ˆ à®µà®¿à®±à¯à®•', en: '1: List Produce', hi: '1: à¤«à¤¸à¤² à¤¬à¥‡à¤šà¥‡à¤‚' } },
            { key: '2', label: { ta: '2: à®†à®°à¯à®Ÿà®°à¯à®•à®³à¯ˆ à®…à®±à®¿à®¯', en: '2: Check Orders', hi: '2: à¤‘à¤°à¥à¤¡à¤° à¤œà¤¾à¤‚à¤šà¥‡à¤‚' } },
            { key: '3', label: { ta: '3: à®‡à®°à¯à®ªà¯à®ªà¯ˆ à®…à®±à®¿à®¯', en: '3: Check Stock', hi: '3: à¤¸à¥à¤Ÿà¥‰à¤• à¤œà¤¾à¤¨à¥‡à¤‚' } },
            { key: '4', label: { ta: '4: à®šà®¨à¯à®¤à¯ˆ à®µà®¿à®²à¯ˆ à®•à¯‡à®Ÿà¯à®•', en: '4: Hear Prices', hi: '4: à¤®à¤‚à¤¡à¥€ à¤­à¤¾à¤µ' } },
            { key: '5', label: { ta: '5: à®µà®¾à®Ÿà®¿à®•à¯à®•à¯ˆà®¯à®¾à®³à®°à¯ à®‰à®¤à®µà®¿', en: '5: Support Desk', hi: '5: à¤¸à¤¹à¤¾à¤¯à¤¤à¤¾' } },
          ],
        };
      }

      case 'MAIN_MENU': {
        if (key === '1') {
          this.currentState = 'LIST_PRODUCE_CATEGORY';
          return {
            state: 'LIST_PRODUCE_CATEGORY',
            promptText: {
              ta: 'à®ªà¯Šà®°à¯à®³à¯ à®µà®•à¯ˆà®¯à¯ˆ à®¤à¯‡à®°à¯à®µà¯ à®šà¯†à®¯à¯à®•: à®¤à®•à¯à®•à®¾à®³à®¿à®¯à®¿à®±à¯à®•à¯ 1, à®ªà®šà¯à®šà¯ˆ à®¨à¯†à®²à¯à®²à®¿à®±à¯à®•à¯ 2, à®•à®¤à¯à®¤à®°à®¿à®•à¯à®•à®¾à®¯à®¿à®±à¯à®•à¯ 3, à®µà¯†à®™à¯à®•à®¾à®¯à®¤à¯à®¤à®¿à®±à¯à®•à¯ 4 à® à®…à®´à¯à®¤à¯à®¤à®µà¯à®®à¯.',
              en: 'Select Product Category: Press 1 for Tomato, Press 2 for Raw Paddy, Press 3 for Brinjal, Press 4 for Onion.',
              hi: 'à¤«à¤¸à¤² à¤šà¥à¤¨à¥‡à¤‚: à¤Ÿà¤®à¤¾à¤Ÿà¤° à¤•à¥‡ à¤²à¤¿à¤ 1 à¤¦à¤¬à¤¾à¤à¤‚, à¤•à¤šà¥à¤šà¥‡ à¤§à¤¾à¤¨ à¤•à¥‡ à¤²à¤¿à¤ 2 à¤¦à¤¬à¤¾à¤à¤‚, à¤¬à¥ˆà¤‚à¤—à¤¨ à¤•à¥‡ à¤²à¤¿à¤ 3 à¤¦à¤¬à¤¾à¤à¤‚, à¤ªà¥à¤¯à¤¾à¤œ à¤•à¥‡ à¤²à¤¿à¤ 4 à¤¦à¤¬à¤¾à¤à¤‚à¥¤',
            },
            options: [
              { key: '1', label: { ta: '1: à®¤à®•à¯à®•à®¾à®³à®¿ (Tomato)', en: '1: Tomato', hi: '1: à¤Ÿà¤®à¤¾à¤Ÿà¤°' } },
              { key: '2', label: { ta: '2: à®ªà®šà¯à®šà¯ˆ à®¨à¯†à®²à¯ (Raw Paddy)', en: '2: Raw Paddy', hi: '2: à¤•à¤šà¥à¤šà¤¾ à¤§à¤¾à¤¨' } },
              { key: '3', label: { ta: '3: à®•à®¤à¯à®¤à®°à®¿à®•à¯à®•à®¾à®¯à¯ (Brinjal)', en: '3: Brinjal', hi: '3: à¤¬à¥ˆà¤‚à¤—à¤¨' } },
              { key: '4', label: { ta: '4: à®µà¯†à®™à¯à®•à®¾à®¯à®®à¯ (Onion)', en: '4: Onion', hi: '4: à¤ªà¥à¤¯à¤¾à¤œ' } },
            ],
          };
        } else if (key === '2') {
          this.currentState = 'CHECK_ORDERS';
          const orders = storageService.getOrders();
          const activeOrders = orders.filter((o) => o.status !== 'DELIVERED');
          const count = activeOrders.length;

          return {
            state: 'CHECK_ORDERS',
            promptText: {
              ta: `à®‰à®™à¯à®•à®³à®¿à®Ÿà®®à¯ ${count} à®šà¯†à®¯à®²à®¿à®²à¯ à®‰à®³à¯à®³ à®†à®°à¯à®Ÿà®°à¯à®•à®³à¯ à®‰à®³à¯à®³à®©. à®šà®®à¯€à®ªà®¤à¯à®¤à®¿à®¯ à®†à®°à¯à®Ÿà®°à¯: ${activeOrders[0]?.items[0]?.productName || 'à®¤à®•à¯à®•à®¾à®³à®¿'} - à®¤à¯Šà®•à¯ˆ â‚¹${activeOrders[0]?.totalAmount || '240'}. à®®à¯à®¤à®©à¯à®®à¯ˆ à®®à¯†à®©à¯à®µà¯à®•à¯à®•à¯ à®šà¯†à®²à¯à®² * à®…à®´à¯à®¤à¯à®¤à®µà¯à®®à¯.`,
              en: `You have ${count} active orders. Latest order: ${activeOrders[0]?.items[0]?.productName || 'Tomatoes'} for â‚¹${activeOrders[0]?.totalAmount || '240'}. Press * for main menu.`,
              hi: `à¤†à¤ªà¤•à¥‡ à¤ªà¤¾à¤¸ ${count} à¤¸à¤•à¥à¤°à¤¿à¤¯ à¤‘à¤°à¥à¤¡à¤° à¤¹à¥ˆà¤‚à¥¤ à¤¨à¤µà¥€à¤¨à¤¤à¤® à¤‘à¤°à¥à¤¡à¤°: ${activeOrders[0]?.items[0]?.productName || 'à¤Ÿà¤®à¤¾à¤Ÿà¤°'} - â‚¹${activeOrders[0]?.totalAmount || '240'}à¥¤ à¤®à¥à¤–à¥à¤¯ à¤®à¥‡à¤¨à¥‚ à¤•à¥‡ à¤²à¤¿à¤ * à¤¦à¤¬à¤¾à¤à¤‚à¥¤`,
            },
            options: [
              { key: '*', label: { ta: '* à®®à¯à®¤à®©à¯à®®à¯ˆ à®®à¯†à®©à¯', en: '* Main Menu', hi: '* à¤®à¥à¤–à¥à¤¯ à¤®à¥‡à¤¨à¥‚' } },
              { key: '#', label: { ta: '# à®…à®´à¯ˆà®ªà¯à®ªà¯ˆ à®®à¯à®Ÿà®¿', en: '# End Call', hi: '# à¤•à¥‰à¤² à¤¸à¤®à¤¾à¤ªà¥à¤¤' } },
            ],
          };
        } else if (key === '3') {
          this.currentState = 'CHECK_STOCK';
          const products = storageService.getProducts();
          const stockSummary = products.slice(0, 3).map((p) => `${p.name}: ${p.quantity} ${p.unit}`).join(', ');

          return {
            state: 'CHECK_STOCK',
            promptText: {
              ta: `à®‰à®™à¯à®•à®³à¯ à®ªà®£à¯à®£à¯ˆ à®‡à®°à¯à®ªà¯à®ªà¯ à®µà®¿à®ªà®°à®®à¯: ${stockSummary}. à®…à®©à¯ˆà®¤à¯à®¤à¯ à®ªà¯Šà®°à¯à®Ÿà¯à®•à®³à¯à®®à¯ à®šà®¨à¯à®¤à¯ˆà®¯à®¿à®²à¯ à®ªà®¾à®°à¯à®µà¯ˆà®•à¯à®•à¯ à®‰à®³à¯à®³à®©. à®®à¯à®¤à®©à¯à®®à¯ˆ à®®à¯†à®©à¯à®µà¯à®•à¯à®•à¯ à®šà¯†à®²à¯à®² * à®…à®´à¯à®¤à¯à®¤à®µà¯à®®à¯.`,
              en: `Your stock status: ${stockSummary}. All items are live on the direct marketplace. Press * for main menu.`,
              hi: `à¤†à¤ªà¤•à¥€ à¤«à¤¸à¤² à¤¸à¥à¤Ÿà¥‰à¤• à¤œà¤¾à¤¨à¤•à¤¾à¤°à¥€: ${stockSummary}à¥¤ à¤¸à¤­à¥€ à¤«à¤¸à¤²à¥‡à¤‚ à¤¬à¤¾à¤œà¤¾à¤° à¤®à¥‡à¤‚ à¤²à¤¾à¤‡à¤µ à¤¹à¥ˆà¤‚à¥¤ à¤®à¥à¤–à¥à¤¯ à¤®à¥‡à¤¨à¥‚ à¤•à¥‡ à¤²à¤¿à¤ * à¤¦à¤¬à¤¾à¤à¤‚à¥¤`,
            },
            options: [
              { key: '*', label: { ta: '* à®®à¯à®¤à®©à¯à®®à¯ˆ à®®à¯†à®©à¯', en: '* Main Menu', hi: '* à¤®à¥à¤–à¥à¤¯ à¤®à¥‡à¤¨à¥‚' } },
            ],
          };
        } else if (key === '4') {
          this.currentState = 'HEAR_PRICES';
          const trends = storageService.getPriceTrends();
          const priceText = trends.slice(0, 3).map((t) => `${t.productName}: â‚¹${t.currentAvgPrice}/${t.unit}`).join(', ');

          return {
            state: 'HEAR_PRICES',
            promptText: {
              ta: `à®‡à®©à¯à®±à¯ˆà®¯ à®šà®°à®¾à®šà®°à®¿ à®¨à¯‡à®°à®Ÿà®¿ à®šà®¨à¯à®¤à¯ˆ à®µà®¿à®²à¯ˆ à®¨à®¿à®²à®µà®°à®®à¯: ${priceText}. à®‡à®Ÿà¯ˆà®¤à¯à®¤à®°à®•à®°à¯ à®‡à®²à¯à®²à®¾à®¤à®¤à®¾à®²à¯ 20% à®…à®¤à®¿à®• à®²à®¾à®ªà®®à¯ à®•à®¿à®Ÿà¯ˆà®•à¯à®•à®¿à®±à®¤à¯. à®®à¯à®¤à®©à¯à®®à¯ˆ à®®à¯†à®©à¯à®µà¯à®•à¯à®•à¯ à®šà¯†à®²à¯à®² * à®…à®´à¯à®¤à¯à®¤à®µà¯à®®à¯.`,
              en: `Today's average direct market prices: ${priceText}. Direct farmer connection yields +20% higher return. Press * for main menu.`,
              hi: `à¤†à¤œ à¤•à¤¾ à¤”à¤¸à¤¤ à¤¬à¤¾à¤œà¤¾à¤° à¤­à¤¾à¤µ: ${priceText}à¥¤ à¤¬à¤¿à¤šà¥Œà¤²à¤¿à¤ à¤¨ à¤¹à¥‹à¤¨à¥‡ à¤¸à¥‡ 20% à¤…à¤§à¤¿à¤• à¤²à¤¾à¤­à¥¤ à¤®à¥à¤–à¥à¤¯ à¤®à¥‡à¤¨à¥‚ à¤•à¥‡ à¤²à¤¿à¤ * à¤¦à¤¬à¤¾à¤à¤‚à¥¤`,
            },
            options: [
              { key: '*', label: { ta: '* à®®à¯à®¤à®©à¯à®®à¯ˆ à®®à¯†à®©à¯', en: '* Main Menu', hi: '* à¤®à¥à¤–à¥à¤¯ à¤®à¥‡à¤¨à¥‚' } },
            ],
          };
        } else if (key === '5') {
          this.currentState = 'SUPPORT_CONNECT';
          return {
            state: 'SUPPORT_CONNECT',
            promptText: {
              ta: 'à®ªà®¾à®°à¯à®®à®°à¯à®•à®©à¯†à®•à¯à®Ÿà¯ à®µà¯‡à®³à®¾à®£à¯ à®‰à®¤à®µà®¿ à®®à¯ˆà®¯ à®…à®¤à®¿à®•à®¾à®°à®¿à®•à¯à®•à¯ à®‰à®™à¯à®•à®³à¯ à®…à®´à¯ˆà®ªà¯à®ªà¯ à®‡à®£à¯ˆà®•à¯à®•à®ªà¯à®ªà®Ÿà¯à®•à®¿à®±à®¤à¯. à®•à®Ÿà¯à®Ÿà®£à®®à®¿à®²à¯à®²à®¾ à®‰à®¤à®µà®¿ à®Žà®£à¯: 1800-425-3276. à®•à®¾à®¤à¯à®¤à®¿à®°à¯à®•à¯à®•à®µà¯à®®à¯.',
              en: 'Connecting your call to FarmerConnect Agricultural Support Executive at Coimbatore Hub (Toll-Free 1800-425-3276). Please stay on line.',
              hi: 'à¤†à¤ªà¤•à¥€ à¤•à¥‰à¤² à¤«à¤¾à¤°à¥à¤®à¤°à¤•à¤¨à¥‡à¤•à¥à¤Ÿ à¤•à¥ƒà¤·à¤¿ à¤¸à¤¹à¤¾à¤¯à¤¤à¤¾ à¤…à¤§à¤¿à¤•à¤¾à¤°à¥€ à¤¸à¥‡ à¤œà¥‹à¤¡à¤¼à¥€ à¤œà¤¾ à¤°à¤¹à¥€ à¤¹à¥ˆ (à¤Ÿà¥‹à¤²-à¤«à¥à¤°à¥€ 1800-425-3276)à¥¤ à¤•à¥ƒà¤ªà¤¯à¤¾ à¤ªà¥à¤°à¤¤à¥€à¤•à¥à¤·à¤¾ à¤•à¤°à¥‡à¤‚à¥¤',
            },
            options: [
              { key: '*', label: { ta: '* à®®à¯à®¤à®©à¯à®®à¯ˆ à®®à¯†à®©à¯', en: '* Main Menu', hi: '* à¤®à¥à¤–à¥à¤¯ à¤®à¥‡à¤¨à¥‚' } },
            ],
          };
        }
        break;
      }

      case 'LIST_PRODUCE_CATEGORY': {
        if (key === '1') {
          this.tempProduceDraft.category = 'VEGETABLE';
          this.tempProduceDraft.name = 'Country Tomatoes (à®¨à®¾à®Ÿà¯à®Ÿà¯ à®¤à®•à¯à®•à®¾à®³à®¿)';
        } else if (key === '2') {
          this.tempProduceDraft.category = 'PADDY';
          this.tempProduceDraft.name = 'Bhavani Ponni Raw Paddy (à®ªà®µà®¾à®©à®¿ à®ªà¯Šà®©à¯à®©à®¿ à®ªà®šà¯à®šà¯ˆ à®¨à¯†à®²à¯)';
        } else if (key === '3') {
          this.tempProduceDraft.category = 'VEGETABLE';
          this.tempProduceDraft.name = 'Green Round Brinjal (à®ªà®šà¯à®šà¯ˆ à®•à®¤à¯à®¤à®°à®¿à®•à¯à®•à®¾à®¯à¯)';
        } else {
          this.tempProduceDraft.category = 'VEGETABLE';
          this.tempProduceDraft.name = 'Red Bellary Onion (à®šà®¿à®µà®ªà¯à®ªà¯ à®µà¯†à®™à¯à®•à®¾à®¯à®®à¯)';
        }

        this.currentState = 'LIST_PRODUCE_QUANTITY';
        return {
          state: 'LIST_PRODUCE_QUANTITY',
          promptText: {
            ta: `${this.tempProduceDraft.name} à®¤à¯‡à®°à¯à®µà¯ à®šà¯†à®¯à¯à®¯à®ªà¯à®ªà®Ÿà¯à®Ÿà®¤à¯. à®…à®³à®µà¯ˆ à®¤à¯‡à®°à¯à®µà¯ à®šà¯†à®¯à¯à®¯à®µà¯à®®à¯: 50 à®•à®¿à®²à¯‹à®µà®¿à®±à¯à®•à¯ 1, 100 à®•à®¿à®²à¯‹à®µà®¿à®±à¯à®•à¯ 2, 250 à®•à®¿à®²à¯‹à®µà®¿à®±à¯à®•à¯ 3, 500 à®•à®¿à®²à¯‹à®µà®¿à®±à¯à®•à¯ 4 à® à®…à®´à¯à®¤à¯à®¤à®µà¯à®®à¯.`,
            en: `${this.tempProduceDraft.name} selected. Select quantity: Press 1 for 50 kg, Press 2 for 100 kg, Press 3 for 250 kg, Press 4 for 500 kg.`,
            hi: `${this.tempProduceDraft.name} à¤šà¥à¤¨à¤¾ à¤—à¤¯à¤¾à¥¤ à¤®à¤¾à¤¤à¥à¤°à¤¾ à¤šà¥à¤¨à¥‡à¤‚: 50 à¤•à¤¿à¤²à¥‹ à¤•à¥‡ à¤²à¤¿à¤ 1, 100 à¤•à¤¿à¤²à¥‹ à¤•à¥‡ à¤²à¤¿à¤ 2, 250 à¤•à¤¿à¤²à¥‹ à¤•à¥‡ à¤²à¤¿à¤ 3, 500 à¤•à¤¿à¤²à¥‹ à¤•à¥‡ à¤²à¤¿à¤ 4 à¤¦à¤¬à¤¾à¤à¤‚à¥¤`,
          },
          options: [
            { key: '1', label: { ta: '1: 50 kg', en: '1: 50 kg', hi: '1: 50 à¤•à¤¿à¤²à¥‹' } },
            { key: '2', label: { ta: '2: 100 kg', en: '2: 100 kg', hi: '2: 100 à¤•à¤¿à¤²à¥‹' } },
            { key: '3', label: { ta: '3: 250 kg', en: '3: 250 kg', hi: '3: 250 à¤•à¤¿à¤²à¥‹' } },
            { key: '4', label: { ta: '4: 500 kg', en: '4: 500 kg', hi: '4: 500 à¤•à¤¿à¤²à¥‹' } },
          ],
        };
      }

      case 'LIST_PRODUCE_QUANTITY': {
        const qtyMap: Record<string, number> = { '1': 50, '2': 100, '3': 250, '4': 500 };
        this.tempProduceDraft.quantity = qtyMap[key] || 100;

        this.currentState = 'LIST_PRODUCE_PRICE';
        return {
          state: 'LIST_PRODUCE_PRICE',
          promptText: {
            ta: 'à®µà®¿à®²à¯ˆà®¯à¯ˆ à®¤à¯‡à®°à¯à®µà¯ à®šà¯†à®¯à¯à®•: à®šà®¨à¯à®¤à¯ˆ à®ªà®°à®¿à®¨à¯à®¤à¯à®°à¯ˆ à®µà®¿à®²à¯ˆà®•à¯à®•à¯ (â‚¹24/à®•à®¿à®²à¯‹) 1, à®šà¯Šà®¨à¯à®¤ à®µà®¿à®²à¯ˆ â‚¹28/à®•à®¿à®²à¯‹à®µà®¿à®±à¯à®•à¯ 2 à® à®…à®´à¯à®¤à¯à®¤à®µà¯à®®à¯.',
            en: 'Select Price: Press 1 for Recommended Market Price (â‚¹24/unit), Press 2 for Custom Premium Price (â‚¹28/unit).',
            hi: 'à¤®à¥‚à¤²à¥à¤¯ à¤šà¥à¤¨à¥‡à¤‚: à¤…à¤¨à¥à¤¶à¤‚à¤¸à¤¿à¤¤ à¤¬à¤¾à¤œà¤¾à¤° à¤®à¥‚à¤²à¥à¤¯ (â‚¹24/à¤‡à¤•à¤¾à¤ˆ) à¤•à¥‡ à¤²à¤¿à¤ 1 à¤¦à¤¬à¤¾à¤à¤‚, à¤ªà¥à¤°à¥€à¤®à¤¿à¤¯à¤® à¤®à¥‚à¤²à¥à¤¯ (â‚¹28/à¤‡à¤•à¤¾à¤ˆ) à¤•à¥‡ à¤²à¤¿à¤ 2 à¤¦à¤¬à¤¾à¤à¤‚à¥¤',
          },
          options: [
            { key: '1', label: { ta: '1: â‚¹24/kg (à®ªà®°à®¿à®¨à¯à®¤à¯à®°à¯ˆ à®µà®¿à®²à¯ˆ)', en: '1: â‚¹24/unit (Recommended)', hi: '1: â‚¹24/à¤‡à¤•à¤¾à¤ˆ (à¤…à¤¨à¥à¤¶à¤‚à¤¸à¤¿à¤¤)' } },
            { key: '2', label: { ta: '2: â‚¹28/kg (à®ªà®¿à®°à¯€à®®à®¿à®¯à®®à¯ à®µà®¿à®²à¯ˆ)', en: '2: â‚¹28/unit (Premium)', hi: '2: â‚¹28/à¤‡à¤•à¤¾à¤ˆ (à¤ªà¥à¤°à¥€à¤®à¤¿à¤¯à¤®)' } },
          ],
        };
      }

      case 'LIST_PRODUCE_PRICE': {
        this.tempProduceDraft.expectedPrice = key === '2' ? 28 : 24;
        this.currentState = 'LIST_PRODUCE_CONFIRM';

        return {
          state: 'LIST_PRODUCE_CONFIRM',
          promptText: {
            ta: `à®µà®¿à®µà®°à®™à¯à®•à®³à¯ˆ à®‰à®±à¯à®¤à®¿à®ªà¯à®ªà®Ÿà¯à®¤à¯à®¤à®µà¯à®®à¯: ${this.tempProduceDraft.name}, à®…à®³à®µà¯ ${this.tempProduceDraft.quantity} à®•à®¿à®²à¯‹, à®µà®¿à®²à¯ˆ â‚¹${this.tempProduceDraft.expectedPrice}/à®•à®¿à®²à¯‹. à®ªà®Ÿà¯à®Ÿà®¿à®¯à®²à®¿à®Ÿ 1 à® à®…à®´à¯à®¤à¯à®¤à®µà¯à®®à¯, à®°à®¤à¯à®¤à¯ à®šà¯†à®¯à¯à®¯ 2 à® à®…à®´à¯à®¤à¯à®¤à®µà¯à®®à¯.`,
            en: `Confirm details: ${this.tempProduceDraft.name}, Quantity ${this.tempProduceDraft.quantity} kg, Expected Price â‚¹${this.tempProduceDraft.expectedPrice}/kg. Press 1 to confirm & publish, Press 2 to cancel.`,
            hi: `à¤µà¤¿à¤µà¤°à¤£ à¤•à¥€ à¤ªà¥à¤·à¥à¤Ÿà¤¿ à¤•à¤°à¥‡à¤‚: ${this.tempProduceDraft.name}, à¤®à¤¾à¤¤à¥à¤°à¤¾ ${this.tempProduceDraft.quantity} à¤•à¤¿à¤²à¥‹, à¤®à¥‚à¤²à¥à¤¯ â‚¹${this.tempProduceDraft.expectedPrice}/à¤•à¤¿à¤²à¥‹à¥¤ à¤ªà¥à¤·à¥à¤Ÿà¤¿ à¤•à¥‡ à¤²à¤¿à¤ 1 à¤¦à¤¬à¤¾à¤à¤‚, à¤°à¤¦à¥à¤¦ à¤•à¤°à¤¨à¥‡ à¤•à¥‡ à¤²à¤¿à¤ 2 à¤¦à¤¬à¤¾à¤à¤‚à¥¤`,
          },
          options: [
            { key: '1', label: { ta: '1: à®‰à®±à¯à®¤à®¿ à®šà¯†à®¯à¯ (Confirm)', en: '1: Confirm & Publish', hi: '1: à¤ªà¥à¤·à¥à¤Ÿà¤¿ à¤•à¤°à¥‡à¤‚' } },
            { key: '2', label: { ta: '2: à®°à®¤à¯à®¤à¯ à®šà¯†à®¯à¯ (Cancel)', en: '2: Cancel', hi: '2: à¤°à¤¦à¥à¤¦ à¤•à¤°à¥‡à¤‚' } },
          ],
        };
      }

      case 'LIST_PRODUCE_CONFIRM': {
        if (key === '1') {
          const user = storageService.getCurrentUser();
          const newProduct = storageService.addProduct({
            farmerId: user?.id || 'farmer_01',
            farmerName: user?.name || 'Muthusamy Gounder',
            farmerPhone: user?.phone || '9842156789',
            farmerLocation: user?.location || 'Thondamuthur, Coimbatore',
            farmerDistrict: user?.district || 'Coimbatore',
            category: this.tempProduceDraft.category || 'VEGETABLE',
            name: this.tempProduceDraft.name || 'Country Tomatoes',
            quantity: this.tempProduceDraft.quantity || 100,
            originalQuantity: this.tempProduceDraft.quantity || 100,
            unit: this.tempProduceDraft.category === 'PADDY' ? 'bag' : 'kg',
            quality: 'Grade A',
            harvestDate: new Date().toISOString().split('T')[0],
            availableFrom: new Date().toISOString().split('T')[0],
            expectedPrice: this.tempProduceDraft.expectedPrice || 24,
            buyerEligibility: this.tempProduceDraft.category === 'PADDY' ? 'GROCERY_ONLY' : 'ALL',
            storageRequired: false,
            imageUrl: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=500&auto=format&fit=crop&q=80',
            status: 'AVAILABLE',
            daysInStock: 0,
            stockAgeStatus: 'FRESH',
            organic: true,
          });

          this.currentState = 'MAIN_MENU';
          return {
            state: 'MAIN_MENU',
            actionResult: `Produce listed successfully via IVR! Batch #${newProduct.batchId} created.`,
            promptText: {
              ta: `à®‰à®™à¯à®•à®³à¯ à®µà®¿à®³à¯ˆà®ªà¯Šà®°à¯à®³à¯ à®µà¯†à®±à¯à®±à®¿à®•à®°à®®à®¾à®• à®ªà®¤à®¿à®µà¯ à®šà¯†à®¯à¯à®¯à®ªà¯à®ªà®Ÿà¯à®Ÿà®¤à¯! à®ªà¯‡à®Ÿà¯à®šà¯ à®Žà®£à¯: ${newProduct.batchId}. à®µà®¾à®Ÿà®¿à®•à¯à®•à¯ˆà®¯à®¾à®³à®°à¯à®•à®³à¯ à®‰à®Ÿà®©à®Ÿà®¿à®¯à®¾à®• à®†à®°à¯à®Ÿà®°à¯ à®šà¯†à®¯à¯à®¯à®²à®¾à®®à¯. à®®à¯à®¤à®©à¯à®®à¯ˆ à®®à¯†à®©à¯à®µà¯à®•à¯à®•à¯ à®šà¯†à®²à¯à®² * à®…à®´à¯à®¤à¯à®¤à®µà¯à®®à¯.`,
              en: `Your produce was listed successfully via voice! Batch #${newProduct.batchId}. Nearby buyers can now place orders. Press * for main menu.`,
              hi: `à¤†à¤ªà¤•à¥€ à¤«à¤¸à¤² à¤µà¥‰à¤¯à¤¸ à¤¦à¥à¤µà¤¾à¤°à¤¾ à¤¸à¤«à¤²à¤¤à¤¾à¤ªà¥‚à¤°à¥à¤µà¤• à¤¦à¤°à¥à¤œ à¤¹à¥‹ à¤—à¤ˆ! à¤¬à¥ˆà¤š #${newProduct.batchId}à¥¤ à¤–à¤°à¥€à¤¦à¤¾à¤° à¤…à¤¬ à¤‘à¤°à¥à¤¡à¤° à¤•à¤° à¤¸à¤•à¤¤à¥‡ à¤¹à¥ˆà¤‚à¥¤ à¤®à¥à¤–à¥à¤¯ à¤®à¥‡à¤¨à¥‚ à¤•à¥‡ à¤²à¤¿à¤ * à¤¦à¤¬à¤¾à¤à¤‚à¥¤`,
            },
            options: [
              { key: '*', label: { ta: '* à®®à¯à®¤à®©à¯à®®à¯ˆ à®®à¯†à®©à¯', en: '* Main Menu', hi: '* à¤®à¥à¤–à¥à¤¯ à¤®à¥‡à¤¨à¥‚' } },
              { key: '#', label: { ta: '# à®…à®´à¯ˆà®ªà¯à®ªà¯ˆ à®®à¯à®Ÿà®¿', en: '# End Call', hi: '# à¤•à¥‰à¤² à¤¸à¤®à¤¾à¤ªà¥à¤¤' } },
            ],
          };
        } else {
          this.currentState = 'MAIN_MENU';
          return {
            state: 'MAIN_MENU',
            promptText: {
              ta: 'à®ªà®¤à®¿à®µà¯ à®°à®¤à¯à®¤à¯ à®šà¯†à®¯à¯à®¯à®ªà¯à®ªà®Ÿà¯à®Ÿà®¤à¯. à®®à¯à®¤à®©à¯à®®à¯ˆ à®®à¯†à®©à¯à®µà®¿à®±à¯à®•à¯ à®¤à®¿à®°à¯à®®à¯à®ªà¯à®•à®¿à®±à¯€à®°à¯à®•à®³à¯. à®®à¯à®¤à®©à¯à®®à¯ˆ à®®à¯†à®©à¯à®µà¯à®•à¯à®•à¯ * à®…à®´à¯à®¤à¯à®¤à®µà¯à®®à¯.',
              en: 'Listing cancelled. Returning to main menu. Press * to hear options.',
              hi: 'à¤¦à¤°à¥à¤œ à¤•à¤°à¤¨à¤¾ à¤°à¤¦à¥à¤¦ à¤•à¤¿à¤¯à¤¾ à¤—à¤¯à¤¾à¥¤ à¤®à¥à¤–à¥à¤¯ à¤®à¥‡à¤¨à¥‚ à¤ªà¤° à¤²à¥Œà¤Ÿ à¤°à¤¹à¥‡ à¤¹à¥ˆà¤‚à¥¤ à¤µà¤¿à¤•à¤²à¥à¤ªà¥‹à¤‚ à¤•à¥‡ à¤²à¤¿à¤ * à¤¦à¤¬à¤¾à¤à¤‚à¥¤',
            },
            options: [
              { key: '*', label: { ta: '* à®®à¯à®¤à®©à¯à®®à¯ˆ à®®à¯†à®©à¯', en: '* Main Menu', hi: '* à¤®à¥à¤–à¥à¤¯ à¤®à¥‡à¤¨à¥‚' } },
            ],
          };
        }
      }

      default: {
        if (key === '*') {
          this.currentState = 'MAIN_MENU';
          return {
            state: 'MAIN_MENU',
            promptText: {
              ta: 'à®®à¯à®¤à®©à¯à®®à¯ˆ à®®à¯†à®©à¯: à®µà®¿à®³à¯ˆà®ªà¯Šà®°à¯à®³à¯ˆ à®µà®¿à®±à¯à®• 1, à®‰à®™à¯à®•à®³à¯ à®†à®°à¯à®Ÿà®°à¯à®•à®³à¯ˆ à®…à®±à®¿à®¯ 2, à®‡à®°à¯à®ªà¯à®ªà¯ˆ à®…à®±à®¿à®¯ 3, à®šà®¨à¯à®¤à¯ˆ à®µà®¿à®²à¯ˆà®¯à¯ˆ à®•à¯‡à®Ÿà¯à®• 4, à®µà®¾à®Ÿà®¿à®•à¯à®•à¯ˆà®¯à®¾à®³à®°à¯ à®‰à®¤à®µà®¿à®•à¯à®•à¯ 5 à® à®…à®´à¯à®¤à¯à®¤à®µà¯à®®à¯.',
              en: 'Main Menu: Press 1 to List Produce, Press 2 to Check Orders, Press 3 to Check Stock, Press 4 to Hear Prices, Press 5 for Support.',
              hi: 'à¤®à¥à¤–à¥à¤¯ à¤®à¥‡à¤¨à¥‚: à¤«à¤¸à¤² à¤¦à¤°à¥à¤œ à¤•à¤°à¤¨à¥‡ à¤•à¥‡ à¤²à¤¿à¤ 1, à¤‘à¤°à¥à¤¡à¤° à¤•à¥‡ à¤²à¤¿à¤ 2, à¤¸à¥à¤Ÿà¥‰à¤• à¤•à¥‡ à¤²à¤¿à¤ 3, à¤­à¤¾à¤µ à¤•à¥‡ à¤²à¤¿à¤ 4, à¤¸à¤¹à¤¾à¤¯à¤¤à¤¾ à¤•à¥‡ à¤²à¤¿à¤ 5 à¤¦à¤¬à¤¾à¤à¤‚à¥¤',
            },
            options: [
              { key: '1', label: { ta: '1: à®µà®¿à®³à¯ˆà®ªà¯Šà®°à¯à®³à¯ˆ à®µà®¿à®±à¯à®•', en: '1: List Produce', hi: '1: à¤«à¤¸à¤² à¤¬à¥‡à¤šà¥‡à¤‚' } },
              { key: '2', label: { ta: '2: à®†à®°à¯à®Ÿà®°à¯à®•à®³à¯ˆ à®…à®±à®¿à®¯', en: '2: Check Orders', hi: '2: à¤‘à¤°à¥à¤¡à¤° à¤œà¤¾à¤‚à¤šà¥‡à¤‚' } },
              { key: '3', label: { ta: '3: à®‡à®°à¯à®ªà¯à®ªà¯ˆ à®…à®±à®¿à®¯', en: '3: Check Stock', hi: '3: à¤¸à¥à¤Ÿà¥‰à¤• à¤œà¤¾à¤¨à¥‡à¤‚' } },
              { key: '4', label: { ta: '4: à®šà®¨à¯à®¤à¯ˆ à®µà®¿à®²à¯ˆ à®•à¯‡à®Ÿà¯à®•', en: '4: Hear Prices', hi: '4: à¤­à¤¾à¤µ à¤¸à¥à¤¨à¥‡à¤‚' } },
              { key: '5', label: { ta: '5: à®µà®¾à®Ÿà®¿à®•à¯à®•à¯ˆà®¯à®¾à®³à®°à¯ à®‰à®¤à®µà®¿', en: '5: Support Desk', hi: '5: à¤¸à¤¹à¤¾à¤¯à¤¤à¤¾' } },
            ],
          };
        }
        return this.startCall();
      }
    }
  }

  public endCall(): IVRResponse {
    this.currentState = 'CALL_ENDED';
    return {
      state: 'CALL_ENDED',
      promptText: {
        ta: 'à®ªà®¾à®°à¯à®®à®°à¯à®•à®©à¯†à®•à¯à®Ÿà¯ à®‡à®²à®µà®š à®¤à¯Šà®²à¯ˆà®ªà¯‡à®šà®¿ à®šà¯‡à®µà¯ˆà®¯à¯ˆ à®ªà®¯à®©à¯à®ªà®Ÿà¯à®¤à¯à®¤à®¿à®¯à®®à¯ˆà®•à¯à®•à¯ à®¨à®©à¯à®±à®¿. à®®à¯€à®£à¯à®Ÿà¯à®®à¯ à®…à®´à¯ˆà®•à¯à®•à®µà¯à®®à¯. à®µà®£à®•à¯à®•à®®à¯!',
        en: 'Thank you for calling FarmerConnect Toll-Free Voice Service. Have a fruitful harvest!',
        hi: 'à¤«à¤¾à¤°à¥à¤®à¤°à¤•à¤¨à¥‡à¤•à¥à¤Ÿ à¤Ÿà¥‹à¤²-à¤«à¥à¤°à¥€ à¤µà¥‰à¤¯à¤¸ à¤¸à¥‡à¤µà¤¾ à¤•à¤¾ à¤‰à¤ªà¤¯à¥‹à¤— à¤•à¤°à¤¨à¥‡ à¤•à¥‡ à¤²à¤¿à¤ à¤§à¤¨à¥à¤¯à¤µà¤¾à¤¦à¥¤ à¤«à¤¿à¤° à¤•à¥‰à¤² à¤•à¤°à¥‡à¤‚!',
      },
      options: [],
    };
  }
}

export const ivrService = new IVRService();

