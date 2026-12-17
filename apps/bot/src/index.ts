import { Bot, session, Keyboard } from 'grammy';
import { PlannerAgent } from '@travelu/ai';
import { AssistantAgent } from '@travelu/ai';
import { GuideAgent } from '@travelu/ai';
import { BudgetAgent } from '@travelu/ai';

const TOKEN = process.env.TELEGRAM_BOT_TOKEN;

if (!TOKEN) {
  console.error('❌ TELEGRAM_BOT_TOKEN environment variable is required');
  console.log('Set it with: export TELEGRAM_BOT_TOKEN=your_token_here');
  process.exit(1);
}

const bot = new Bot(TOKEN);
const planner = new PlannerAgent();
const assistant = new AssistantAgent();
const guide = new GuideAgent();
const budget = new BudgetAgent();

interface SessionData {
  step?: string;
  tripData?: Record<string, unknown>;
  conversationHistory?: Array<{ role: 'user' | 'assistant'; content: string }>;
}

function getSessionKey(ctx: any): string {
  return ctx.from?.id?.toString() || 'unknown';
}

bot.use(session({
  initial: (): SessionData => ({
    conversationHistory: [],
  }),
}));

// Welcome command
bot.command('start', (ctx) => {
  const keyboard = new Keyboard()
    .text('Plan Trip').text('Ask Question')
    .row()
    .text('Local Guide').text('Budget Help')
    .row()
    .text('Emergency').text('Help')
    .oneTime()
    .resizable();

  ctx.reply(
    '🏔️ *Welcome to Travelu!*\n\n' +
    'I\'m your AI travel companion for Nepal. I can help with:\n\n' +
    '📋 *Plan Trip* - Create personalized itineraries\n' +
    '💬 *Ask Questions* - Any Nepal travel advice\n' +
    '🍽️ *Local Guide* - Food, culture, hidden gems\n' +
    '💰 *Budget Help* - Cost estimates and tips\n' +
    '🚨 *Emergency* - Important contacts\n\n' +
    'Choose an option below or type /help for commands:',
    { parse_mode: 'Markdown', reply_markup: keyboard }
  );
});

// Help command
bot.command('help', (ctx) => {
  ctx.reply(
    '🏔️ *Travelu Commands*\n\n' +
    '/start - Welcome message\n' +
    '/plan - Plan a new trip\n' +
    '/ask - Ask about Nepal\n' +
    '/guide - Get recommendations\n' +
    '/budget - Budget planning\n' +
    '/emergency - Emergency contacts\n' +
    '/cancel - Cancel current action\n' +
    '/help - Show this message',
    { parse_mode: 'Markdown' }
  );
});

// Plan trip command
bot.command('plan', (ctx) => {
  ctx.session.step = 'awaiting_destination';
  ctx.reply(
    '📋 *Plan Your Nepal Adventure*\n\n' +
    'Where would you like to trek?\n\n' +
    'Popular options:\n' +
    '• Everest Base Camp (14 days)\n' +
    '• Annapurna Circuit (18 days)\n' +
    '• Langtang Valley (10 days)\n' +
    '• Poon Hill (5 days)\n\n' +
    'Type your destination or choose from above:',
    { parse_mode: 'Markdown' }
  );
});

// Ask command
bot.command('ask', (ctx) => {
  ctx.session.step = 'awaiting_question';
  ctx.reply(
    '💬 *Ask About Nepal*\n\n' +
    'I can help with:\n' +
    '• Trek recommendations\n' +
    '• Cultural tips\n' +
    '• Permit requirements\n' +
    '• Weather information\n' +
    '• Food suggestions\n' +
    '• Transportation\n' +
    '• Safety tips\n\n' +
    'What would you like to know?',
    { parse_mode: 'Markdown' }
  );
});

// Guide command
bot.command('guide', (ctx) => {
  ctx.session.step = 'awaiting_guide_query';
  ctx.reply(
    '🍽️ *Local Guide*\n\n' +
    'What are you looking for?\n\n' +
    '• Food & restaurants\n' +
    '• Cultural sites\n' +
    '• Hidden gems\n' +
    '• Photography spots\n' +
    '• Spiritual places\n' +
    '• Festivals & events',
    { parse_mode: 'Markdown' }
  );
});

// Budget command
bot.command('budget', (ctx) => {
  ctx.session.step = 'awaiting_budget_query';
  ctx.reply(
    '💰 *Budget Planning*\n\n' +
    'Tell me about your trip:\n' +
    '• Duration (days)\n' +
    '• Budget tier (budget/mid/luxury)\n' +
    '• Interests (trekking, culture, food)\n\n' +
    'Example: "14 days, budget, trekking and culture"',
    { parse_mode: 'Markdown' }
  );
});

// Emergency command
bot.command('emergency', (ctx) => {
  ctx.reply(
    '🚨 *Emergency Contacts*\n\n' +
    '🚔 *Police:* 100\n' +
    '🚑 *Ambulance:* 102\n' +
    '🚒 *Fire:* 101\n\n' +
    '🚁 *Helicopter Rescue:*\n' +
    '+977-1-4700500 (Everest)\n' +
    '+977-1-5542040 (Kathmandu)\n\n' +
    '📞 *Tourism Helpline:* 1166\n\n' +
    '🏥 *Hospitals:*\n' +
    '• CIWEC Hospital: +977-1-4424052\n' +
    '• Nepal Mediciti: +977-1-5159266\n\n' +
    '⚠️ *Safety Tips:*\n' +
    '• Always carry ID\n' +
    '• Register with your embassy\n' +
    '• Get travel insurance\n' +
    '• Share itinerary with someone',
    { parse_mode: 'Markdown' }
  );
});

// Cancel command
bot.command('cancel', (ctx) => {
  ctx.session.step = undefined;
  ctx.session.tripData = undefined;
  ctx.reply('✅ Action cancelled. What would you like to do?', {
    reply_markup: { remove_keyboard: true }
  });
});

// Quick action handlers
bot.hears('Plan Trip', (ctx) => {
  ctx.session.step = 'awaiting_destination';
  ctx.reply('Where would you like to trek in Nepal?');
});

bot.hears('Ask Question', (ctx) => {
  ctx.session.step = 'awaiting_question';
  ctx.reply('What would you like to know about Nepal?');
});

bot.hears('Local Guide', (ctx) => {
  ctx.session.step = 'awaiting_guide_query';
  ctx.reply('What kind of recommendation are you looking for?');
});

bot.hears('Budget Help', (ctx) => {
  ctx.session.step = 'awaiting_budget_query';
  ctx.reply('Tell me about your trip duration and budget preferences.');
});

bot.hears('Emergency', (ctx) => {
  ctx.reply(
    '🚨 *Emergency Contacts*\n\n' +
    '🚔 Police: 100\n' +
    '🚑 Ambulance: 102\n' +
    '🚁 Helicopter: +977-1-4700500\n' +
    '📞 Tourism: 1166',
    { parse_mode: 'Markdown' }
  );
});

bot.hears('Help', (ctx) => {
  ctx.reply(
    'Choose an option or use commands:\n' +
    '/plan - Plan a trip\n' +
    '/ask - Ask a question\n' +
    '/guide - Get recommendations\n' +
    '/budget - Budget help\n' +
    '/emergency - Emergency contacts'
  );
});

// Message handler
bot.on('message:text', async (ctx) => {
  const text = ctx.message.text;

  // Handle conversation steps
  if (ctx.session.step === 'awaiting_destination') {
    ctx.session.step = 'awaiting_duration';
    ctx.session.tripData = { destination: text };
    ctx.reply(`Great choice! ${text} is amazing.\n\nHow many days do you have for this trip?`);
    return;
  }

  if (ctx.session.step === 'awaiting_duration') {
    ctx.session.step = null;
    const destination = ctx.session.tripData?.destination;
    const days = text;

    ctx.reply(`⏳ Planning your ${days}-day trip to ${destination}...\n\nThis may take a moment.`);

    try {
      const result = await planner.generateItinerary(
        `${destination} trek for ${days} days`
      );

      const trip = (result as any).trip;
      if (trip) {
        let response = `✅ *Your ${destination} Itinerary*\n\n`;
        response += `📅 Duration: ${trip.duration} days\n`;
        response += `💰 Budget: Rs ${(trip.budget?.total || 0).toLocaleString()}\n\n`;

        if (trip.days && trip.days.length > 0) {
          response += `*Highlights:*\n`;
          trip.days.slice(0, 5).forEach((day: any) => {
            response += `• Day ${day.date}: ${day.location} (${day.altitude}m)\n`;
          });
        }

        if (trip.permits) {
          response += `\n📋 *Permits needed:*\n`;
          trip.permits.forEach((p: string) => {
            response += `• ${p}\n`;
          });
        }

        response += `\n💡 Download the Travelu app for the full interactive experience!`;

        ctx.reply(response, { parse_mode: 'Markdown' });
      } else {
        ctx.reply('Here\'s a summary of your trip plan. Download the Travelu app for the complete itinerary!');
      }
    } catch (error) {
      console.error('Itinerary generation failed:', error);
      ctx.reply('Sorry, I had trouble generating your itinerary. Please try again or be more specific about your destination.');
    }
    return;
  }

  if (ctx.session.step === 'awaiting_question') {
    ctx.session.step = null;

    ctx.reply('🤔 Thinking...');

    try {
      const history = ctx.session.conversationHistory || [];
      const response = await assistant.respond(text, {
        chatHistory: history.map(h => ({
          ...h,
          id: '',
          sessionId: '',
          agent: 'assistant' as const,
          timestamp: Date.now(),
        })),
      });

      ctx.session.conversationHistory = [
        ...history.slice(-10),
        { role: 'user', content: text },
        { role: 'assistant', content: response },
      ];

      ctx.reply(response || 'I\'m not sure how to help with that. Try asking about trekking, culture, or logistics in Nepal.');
    } catch (error) {
      console.error('Assistant response failed:', error);
      ctx.reply('Sorry, I encountered an error. Please try again.');
    }
    return;
  }

  if (ctx.session.step === 'awaiting_guide_query') {
    ctx.session.step = null;

    ctx.reply('🔍 Finding recommendations...');

    try {
      const response = await guide.getRecommendation(text);
      ctx.reply(response || 'I recommend exploring the local area. Would you like specific suggestions for food, culture, or nature?');
    } catch (error) {
      console.error('Guide response failed:', error);
      ctx.reply('Sorry, I had trouble finding recommendations. Please try again.');
    }
    return;
  }

  if (ctx.session.step === 'awaiting_budget_query') {
    ctx.session.step = null;

    ctx.reply('📊 Calculating budget...');

    try {
      const response = await budget.analyzeSpending([{
        category: 'general',
        amount: 0,
        description: text,
      }]);
      ctx.reply(response || 'Please tell me your trip duration and preferences for a budget estimate.');
    } catch (error) {
      console.error('Budget response failed:', error);
      ctx.reply('Sorry, I had trouble calculating the budget. Please try again.');
    }
    return;
  }

  // Default: use intent classification
  try {
    const intent = await assistant.classifyIntent(text);

    switch (intent) {
      case 'plan_trip':
        ctx.reply('To plan a trip, use /plan command.');
        break;
      case 'recommendation':
        const rec = await guide.getRecommendation(text);
        ctx.reply(rec || 'Try /guide for recommendations.');
        break;
      case 'budget':
        ctx.reply('For budget help, use /budget command.');
        break;
      case 'help':
        ctx.reply('Use /help to see available commands.');
        break;
      default:
        const response = await assistant.respond(text);
        ctx.reply(response || 'I\'m here to help with Nepal travel. Try /plan, /ask, or /guide.');
    }
  } catch (error) {
    console.error('Message handling failed:', error);
    ctx.reply('Sorry, I encountered an error. Please try again.');
  }
});

// Error handler
bot.catch((err) => {
  console.error('Bot error:', err);
});

// Start bot
console.log('🏔️ Travelu Bot starting...');
console.log('Bot username:', bot.api.getMe().then(m => m.username).catch(() => 'unknown'));

bot.start({
  onStart: (botInfo) => {
    console.log(`✅ Bot @${botInfo.username} is running!`);
    console.log('Press Ctrl+C to stop.');
  },
});
