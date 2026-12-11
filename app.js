const express = require('express');
const line = require('@line/bot-sdk');

const crypto = require('crypto');

const channels = {
  default: {
    channelAccessToken: process.env.CHANNEL_ACCESS_TOKEN,
    channelSecret: process.env.CHANNEL_SECRET,
    client: new line.Client({
      channelAccessToken: process.env.CHANNEL_ACCESS_TOKEN,
      channelSecret: process.env.CHANNEL_SECRET,
    }),
  },
  mwei: { 
    channelAccessToken: process.env.MWEI_CHANNEL_ACCESS_TOKEN,
    channelSecret: process.env.MWEI_CHANNEL_SECRET,
    client: new line.Client({
      channelAccessToken: process.env.MWEI_CHANNEL_ACCESS_TOKEN,
      channelSecret: process.env.MWEI_CHANNEL_SECRET,
    }),
  },
};

2026.12.05 星期六
19:05 正  （沅） await sendBossWarning(orderId, '重複掃描取餐 / 異常操作');
19:06 正  （沅） client.pushMessage(OWNER_USER_ID, ...)

19:10 正  （沅） OWNER_USER_ID

19:15 正  （沅） pushMessage

19:33 正  （沅） await sendBossWarning(
  orderId,
  `新訂單：${userName}｜取餐：${pickupTime}｜付款：${paymentStatus}｜$${summary.totalAmount}\n${summary.summaryText}`
);
19:44 正  （沅） text: `⚠️ 異常取餐警告\n單號：${orderId}\n原因：${reasonText}\n(本月額度：${state.count + 1}/190)`
20:30 正  （沅）  /callback 

20:33 正  （沅） https://express-hello-world-eida.onrender.com/callback

2026.12.09 星期三
17:40 正  （沅） https://express-hello-world-eida.onrender.com/callback

17:53 正  （沅）  MWEI_CHANNEL_ACCESS_TOKEN

17:53 正  （沅）  MWEI_CHANNEL_ACCESS_TOKEN，VALUE 

17:58 正  （沅）  Channel secret

18:04 正  （沅） MWEI_CHANNEL_SECRET。

18:07 正  （沅） 743a11372431e31a1b513fdda8593e74

18:08 正  （沅） MWEI_CHANNEL_ACCESS_TOKEN
18:11 正  （沅） BCmjyI6snF37oIr5ITM8iRNREXLB59QHCHt8HK4MvtVcVJJbxUIbcAm5JtauusS6Qc9bZcMbS72jd6VTHhIGcwv0vuohDL2Ngt7NiiW1z/WWMvTWWoCW+XDCkZinMsjKXWpjc0iKtmc3ziLnk7gX+gdB04t89/10/w1cDnyilFU=

18:13 正  （沅） BCmjyI6snF37oIr5ITM8iRNREXLB59QHCHt8HK4MvtVcVJJbxUIbcAm5JtauusS6Qc9bZcMbS72jd6VTHhIGcwv0vuohDL2Ngt7NiiW1z/WWMvTWWoCW+XDCkZinMsjKXWpjc0iKtmc3ziLnk7gX+gdB04t89/10/w1cDnyilFU=

18:42 正  （沅） const crypto = require('crypto');

const channels = {
  default: {
    channelAccessToken: process.env.CHANNEL_ACCESS_TOKEN,
    channelSecret: process.env.CHANNEL_SECRET,
    client: new line.Client({
      channelAccessToken: process.env.CHANNEL_ACCESS_TOKEN,
      channelSecret: process.env.CHANNEL_SECRET,
    }),
  },
  mwei: {
    channelAccessToken: process.env.MWEI_CHANNEL_ACCESS_TOKEN,
    channelSecret: process.env.MWEI_CHANNEL_SECRET,
    client: new line.Client({
      channelAccessToken: process.env.MWEI_CHANNEL_ACCESS_TOKEN,
      channelSecret: process.env.MWEI_CHANNEL_SECRET,
    }),
  },
};

function detectChannelKey(rawBody, signature) {
  if (!signature) return null;
  for (const [key, ch] of Object.entries(channels)) {
    if (!ch.channelSecret) continue;
    const hash = crypto
      .createHmac('sha256', ch.channelSecret)
      .update(rawBody)
      .digest('base64');
    const sigBuf = Buffer.from(signature);
    const hashBuf = Buffer.from(hash);
    if (sigBuf.length === hashBuf.length && crypto.timingSafeEqual(sigBuf, hashBuf)) {
      return key;
    }
  }
  return null;
}

const app = express();
18:50 正  （沅） sendBossWarning。

18:58 正  （沅） await channels.default.client.pushMessage(
19:03 正  （沅） handleEvent

19:06 正  （沅） (event, activeClient = channels.default.client) {。
19:09 正  （沅） client.replyMessage

19:12 正  （沅） active

19:18 正  （沅）  return
19:21 正  （沅） return activeClient.replyMessage(event.replyToken, {
19:33 正  （沅） handleEvent

19:45 正  （沅）  client

20:03 正  （沅）  async function handleEvent(event) {。
20:32 正  （沅） app.post(
  '/callback',
  express.raw({ type: 'application/json' }),
  function (req, res) {
    const signature = req.headers['x-line-signature'];
    const rawBody = req.body;
    const channelKey = detectChannelKey(rawBody, signature);

    if (!channelKey) {
      console.error('Signature validation failed for all configured channels');
      return res.status(401).send('Signature validation failed');
    }

    let body;
    try {
      body = JSON.parse(rawBody.toString('utf8'));
    } catch (e) {
      return res.status(400).send('Invalid JSON');
    }

    const activeClient = channels[channelKey].client;
    const events = Array.isArray(body.events) ? body.events : [];

    Promise.all(events.map((ev) => handleEvent(ev, activeClient)))
      .then(function (result) {
        res.json(result);
      })
      .catch(function (err) {
        console.error(err);
        res.status(500).end();
      });
  }
);
2026.12.11 星期五
11:01 正  （沅） channels

11:02 正  （沅） detectChannelKey

11:15 正  （沅） function detectChannelKey(rawBody, signature) {
  if (!signature || !rawBody) return null;

  for (const [key, ch] of Object.entries(channels)) {
    const secret = ch.channelSecret ? ch.channelSecret.trim() : '';
    if (!secret) continue;

    const hash = crypto
      .createHmac('sha256', secret)
      .update(rawBody)
      .digest('base64');

    if (hash === signature) {
      return key;
    }
  }

  return null;
}

const app = express();
const fs = require('fs');
const path = require('path');

// ================= 190 則防爆熔斷設定 =================
const COUNTER_FILE = path.join(__dirname, 'line_push_counter.json');
const MAX_LINE_PUSH = 190; // 滿 190 則自動鎖住 LINE 推播，留 10 則緩衝
let printerPrintQueue = []; // 存放轉給熱感應出單機列印的警告單

function getPushState() {
  const thisMonth = new Date().toISOString().slice(0, 7); // 例如 "2026-12"
  try {
    if (fs.existsSync(COUNTER_FILE)) {
      const data = JSON.parse(fs.readFileSync(COUNTER_FILE, 'utf8'));
      if (data.month === thisMonth) return data;
    }
  } catch (e) {}
  return { month: thisMonth, count: 0 };
}

function savePushState(state) {
  fs.writeFileSync(COUNTER_FILE, JSON.stringify(state, null, 2));
}
const menuDB = [
  { item_id: 'M01', category: '主食便當區', name: '招牌排骨飯', price: 110, is_sold_out: false, need_drink_options: false },
  { item_id: 'M02', category: '主食便當區', name: '香酥雞腿飯', price: 120, is_sold_out: false, need_drink_options: false },
  { item_id: 'S01', category: '單點快餐區', name: '黃金甜不辣', price: 50, is_sold_out: false, need_drink_options: false },
  { item_id: 'D01', category: '飲料甜品區', name: '古早味紅茶', price: 30, is_sold_out: false, need_drink_options: true },
  { item_id: 'D02', category: '飲料甜品區', name: '鮮奶茶', price: 50, is_sold_out: false, need_drink_options: true },
];

const cartDB = new Map();
const pendingDepositDB = new Map();
const ordersDB = [];
// 【統一警告入口】以後程式要傳警告給老闆，全部呼叫這個函式！
async function sendBossWarning(orderId, reasonText) {
  const state = getPushState();

  if (state.count < MAX_LINE_PUSH) {
    // ✅ 1～190 則內：正常用 LINE 推播警告給老闆
    if (OWNER_USER_ID) {
      await channels.default.client.pushMessage(OWNER_USER_ID, {
        type: 'text',
      text: `⚠️ 異常取餐警告\n單號：${orderId}\n原因：${reasonText}\n(本月額度：${state.count + 1}/190)`
      });
    }
    state.count += 1;
    savePushState(state);
    console.log(`[LINE推播成功] 本月累計：${state.count}/190`);
  } else {
    // 🔒 滿 190 則後：自動鎖住 LINE，改丟進「出單機列印佇列」
    printerPrintQueue.push({
      id: Date.now(),
      title: '⚠️ 異常取餐警告 - LINE 額度已滿轉出單',
      orderId: orderId,
      reason: reasonText,
      time: new Date().toLocaleTimeString('zh-TW', { hour12: false }),
      beep: true // 提醒前端出單機蜂鳴器嗶嗶叫
    });
    console.log(`[LINE已鎖定] 滿 190 則，已轉出單機列印警告：單號 ${orderId}`);
  }
}

// 讓店家的接單網頁每隔 3 秒來抓一次有沒有「轉出單警告」要印
app.get('/api/printer-warnings', (req, res) => {
  const jobs = [...printerPrintQueue];
  printerPrintQueue = []; // 抓走就清空，避免重複印出
  res.json({ warnings: jobs });
});
function addToCart(userId, item, options) {
  const opt = options || '';
  const cart = cartDB.get(userId) || [];
  const existing = cart.find(function (c) {
    return c.item_id === item.item_id && c.options === opt;
  });
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      item_id: item.item_id,
      name: item.name,
      price: item.price,
      qty: 1,
      options: opt,
    });
  }
  cartDB.set(userId, cart);
}

function getCartSummary(userId) {
  const list = cartDB.get(userId) || [];
  let totalAmount = 0;
  const lines = list.map(function (item) {
    const subtotal = item.price * item.qty;
    totalAmount += subtotal;
    const optText = item.options ? '（' + item.options + '）' : '';
    return '• ' + item.name + optText + ' x' + item.qty + ' = $' + subtotal;
  });
  return {
    list: list,
    totalAmount: totalAmount,
    summaryText: lines.length ? lines.join('\n') : '購物車目前是空的',
  };
}

function sendMenuFlex(replyToken) {
  const itemBoxes = menuDB.map(function (m) {
    return {
      type: 'box',
      layout: 'horizontal',
      margin: 'md',
      contents: [
        {
          type: 'box',
          layout: 'vertical',
          flex: 3,
          contents: [
            { type: 'text', text: m.name, weight: 'bold', size: 'sm', wrap: true },
            {
              type: 'text',
              text: m.is_sold_out ? '已售完' : '$' + m.price + '・' + m.category,
              size: 'xs',
              color: m.is_sold_out ? '#E63946' : '#666666',
              margin: 'xs',
            },
          ],
        },
        {
          type: 'button',
          style: m.is_sold_out ? 'secondary' : 'primary',
          color: m.is_sold_out ? '#CCCCCC' : '#1DB446',
          height: 'sm',
          flex: 2,
          action: {
            type: 'postback',
            label: m.is_sold_out ? '已售完' : '加入',
            data: 'action=add_item&item_id=' + encodeURIComponent(m.item_id),
          },
        },
      ],
    };
  });

  return client.replyMessage(replyToken, {
    type: 'flex',
    altText: '今日菜單',
    contents: {
      type: 'bubble',
      body: {
        type: 'box',
        layout: 'vertical',
        contents: [
          { type: 'text', text: '點餐菜單', weight: 'bold', size: 'lg', color: '#1DB446' },
          { type: 'separator', margin: 'md' },
        ]
          .concat(itemBoxes)
          .concat([
            {
              type: 'button',
              style: 'primary',
              color: '#2A9D8F',
              margin: 'lg',
              height: 'sm',
              action: {
                type: 'postback',
                label: '前往選擇取餐時間',
                data: 'action=checkout_time',
              },
            },
          ]),
      },
    },
  });
}

function sendCartFlex(replyToken, userId, headerTitle) {
  const title = headerTitle || '目前購物車';
  const summary = getCartSummary(userId);
  return client.replyMessage(replyToken, {
    type: 'flex',
    altText: title,
    contents: {
      type: 'bubble',
      body: {
        type: 'box',
        layout: 'vertical',
        contents: [
          { type: 'text', text: title, weight: 'bold', size: 'lg', color: '#2A9D8F' },
          { type: 'separator', margin: 'md' },
          { type: 'text', text: summary.summaryText, size: 'sm', margin: 'md', wrap: true },
          { type: 'text', text: '總金額：$' + summary.totalAmount, weight: 'bold', size: 'md', margin: 'md' },
          {
            type: 'button',
            style: 'primary',
            color: '#1DB446',
            margin: 'lg',
            height: 'sm',
            action: {
              type: 'postback',
              label: '選擇取餐時間',
              data: 'action=checkout_time',
            },
          },
          {
            type: 'button',
            style: 'secondary',
            margin: 'sm',
            height: 'sm',
            action: {
              type: 'postback',
              label: '清空購物車',
              data: 'action=clear_cart',
            },
          },
        ],
      },
    },
  });
}

function sendPickupTimeFlex(replyToken, userId) {
  const summary = getCartSummary(userId);
  if (!summary.list.length || summary.totalAmount <= 0) {
    return client.replyMessage(replyToken, {
      type: 'text',
      text: '您的購物車目前是空的喔！請輸入「我要點餐」選購餐點。',
    });
  }

  const times = ['15分鐘後', '30分鐘後', '45分鐘後', '1小時後'];
  const buttons = times.map(function (t) {
    return {
      type: 'button',
      style: 'primary',
      color: '#2A9D8F',
      margin: 'sm',
      height: 'sm',
      action: {
        type: 'postback',
        label: t,
        data: 'action=select_pickup&time=' + encodeURIComponent(t),
      },
    };
  });

  return client.replyMessage(replyToken, {
    type: 'flex',
    altText: '選擇取餐時間',
    contents: {
      type: 'bubble',
      body: {
        type: 'box',
        layout: 'vertical',
        contents: [
          { type: 'text', text: '請選擇預計取餐時間', weight: 'bold', size: 'lg', color: '#2A9D8F' },
          { type: 'text', text: '目前訂單金額：$' + summary.totalAmount, size: 'sm', margin: 'sm' },
        ].concat(buttons),
      },
    },
  });
}

function sendPaymentMethodFlex(replyToken, pickupTime, totalAmount, isOver500) {
  const overFlag = isOver500 ? '1' : '0';
  const noteText = isOver500
    ? '訂單金額滿 $500，轉帳可選擇訂金一半或一次付清。'
    : '請選擇您的付款方式：';

  return client.replyMessage(replyToken, {
    type: 'flex',
    altText: '選擇付款方式',
    contents: {
      type: 'bubble',
      body: {
        type: 'box',
        layout: 'vertical',
        contents: [
          { type: 'text', text: '選擇付款方式', weight: 'bold', size: 'lg', color: '#E63946' },
          { type: 'text', text: '取餐時間：' + pickupTime + '｜總金額：$' + totalAmount, size: 'sm', margin: 'sm', wrap: true },
          { type: 'text', text: noteText, size: 'xs', color: '#666666', margin: 'xs', wrap: true },
          {
            type: 'button',
            style: 'primary',
            color: '#2A9D8F',
            margin: 'md',
            height: 'sm',
            action: {
              type: 'postback',
              label: '銀行轉帳 / TWQR',
              data:
                'action=pay_method&time=' +
                encodeURIComponent(pickupTime) +
                '&method=' +
                encodeURIComponent('銀行轉帳 / TWQR') +
                '&over500=' +
                overFlag,
            },
          },
          {
            type: 'button',
            style: 'primary',
            color: '#06C755',
            margin: 'sm',
            height: 'sm',
            action: {
              type: 'postback',
              label: 'LINE Pay 個人轉帳',
              data:
                'action=pay_method&time=' +
                encodeURIComponent(pickupTime) +
                '&method=' +
                encodeURIComponent('LINE Pay 個人轉帳') +
                '&over500=' +
                overFlag,
            },
          },
          {
            type: 'button',
            style: 'secondary',
            margin: 'sm',
            height: 'sm',
            action: {
              type: 'postback',
              label: '現場付款',
              data: 'action=pay_cash&time=' + encodeURIComponent(pickupTime),
            },
          },
        ],
      },
    },
  });
}

function sendTransferOptionsFlex(replyToken, pickupTime, totalAmount, method, isOver500) {
  const deposit = Math.ceil(totalAmount * 0.5);
  const detailText =
    method === 'LINE Pay 個人轉帳'
      ? LINEPAY_PERSONAL_INFO
      : BANK_INFO + '\n' + TWQR_INFO;

  const amountText = isOver500
    ? '• 訂金一半：$' + deposit + '\n• 全部一次付清：$' + totalAmount
    : '• 應付金額：$' + totalAmount;

  const buttons = isOver500
    ? [
        {
          type: 'button',
          style: 'primary',
          color: '#FF6B6B',
          margin: 'md',
          height: 'sm',
          action: {
            type: 'postback',
            label: '訂金一半 $' + deposit,
            data:
              'action=ask_last5&time=' +
              encodeURIComponent(pickupTime) +
              '&label=' +
              encodeURIComponent(method + ' - 訂金一半 $' + deposit),
          },
        },
        {
          type: 'button',
          style: 'primary',
          color: '#2A9D8F',
          margin: 'sm',
          height: 'sm',
          action: {
            type: 'postback',
            label: '全部付清 $' + totalAmount,
            data:
              'action=ask_last5&time=' +
              encodeURIComponent(pickupTime) +
              '&label=' +
              encodeURIComponent(method + ' - 全部付清 $' + totalAmount),
          },
        },
      ]
    : [
        {
          type: 'button',
          style: 'primary',
          color: '#2A9D8F',
          margin: 'md',
          height: 'sm',
          action: {
            type: 'postback',
             label: '已完成轉帳 $' + totalAmount,
                        data:
              'action=ask_last5&time=' +
              encodeURIComponent(pickupTime) +
              '&label=' +
              encodeURIComponent(method + ' - 已付清 $' + totalAmount),
          },
        },
      ];

  return client.replyMessage(replyToken, {
    type: 'flex',
    altText: method + ' 付款資訊',
    contents: {
      type: 'bubble',
      body: {
        type: 'box',
        layout: 'vertical',
        contents: [
          { type: 'text', text: method, weight: 'bold', size: 'lg', color: '#E63946' },
          {
            type: 'text',
            text: '訂單總額：$' + totalAmount + '\n' + amountText + '\n\n' + detailText,
            size: 'sm',
            margin: 'md',
            wrap: true,
          },
        ].concat(buttons),
      },
    },
  });
}

function handleDepositCheck(event, userId, pickupTime) {
  const summary = getCartSummary(userId);
  if (!summary.list.length || summary.totalAmount <= 0) {
    return client.replyMessage(event.replyToken, {
      type: 'text',
      text: '您的購物車目前是空的喔！請輸入「我要點餐」選購餐點。',
    });
  }
  return sendPaymentMethodFlex(event.replyToken, pickupTime, summary.totalAmount, summary.totalAmount >= 500);
}

async function finalizeOrder(event, userId, pickupTime, paymentStatus) {
  const summary = getCartSummary(userId);
  if (!summary.list.length || summary.totalAmount <= 0) {
    return client.replyMessage(event.replyToken, {
      type: 'text',
      text: '您的購物車目前是空的喔！請輸入「我要點餐」選購餐點。',
    });
  }

  let userName = 'LINE 顧客';
  try {
    const profile = await client.getProfile(userId);
    if (profile && profile.displayName) {
      userName = profile.displayName;
    }
  } catch (_) {}

  const now = new Date();
  const orderId =
    'ORD-' +
    now.getFullYear() +
    String(now.getMonth() + 1).padStart(2, '0') +
    String(now.getDate()).padStart(2, '0') +
    '-' +
    String(ordersDB.length + 1).padStart(3, '0');

  ordersDB.push({
    order_id: orderId,
    created_at: now.toISOString(),
    pickup_time: pickupTime,
    user_id: userId,
    user_name: userName,
    items_detail: summary.list,
    total_amount: summary.totalAmount,
    payment_status: paymentStatus,
  });

  cartDB.delete(userId);

  
await sendBossWarning(
  orderId,
  `新訂單：${userName}｜取餐：${pickupTime}｜付款：${paymentStatus}｜$${summary.totalAmount}\n${summary.summaryText}`
);
  return client.replyMessage(event.replyToken, {
    type: 'flex',
    altText: '訂單成立通知',
    contents: {
      type: 'bubble',
      body: {
        type: 'box',
        layout: 'vertical',
        contents: [
          { type: 'text', text: '訂單成立！', weight: 'bold', size: 'lg', color: '#1DB446' },
          { type: 'text', text: '單號：' + orderId, size: 'sm', margin: 'md', weight: 'bold' },
          { type: 'text', text: '預計取餐：' + pickupTime, size: 'sm', margin: 'xs' },
          { type: 'text', text: '付款方式：' + paymentStatus, size: 'sm', margin: 'xs' },
          { type: 'separator', margin: 'md' },
          { type: 'text', text: summary.summaryText, size: 'sm', margin: 'md', wrap: true },
          { type: 'text', text: '總金額：$' + summary.totalAmount, weight: 'bold', size: 'md', margin: 'md' },
          {
            type: 'button',
            style: 'secondary',
            margin: 'lg',
            height: 'sm',
            action: {
              type: 'postback',
              label: '取消此筆訂單',
              data: 'action=cancel_order&orderId=' + encodeURIComponent(orderId),
            },
          },
        ],
      },
    },
  });
}

 async function handleEvent(event) {
  if (!event || !event.source) {
    return Promise.resolve(null);
  }
  const userId = event.source.userId;

  if (event.type === 'postback') {
    const params = new URLSearchParams(event.postback.data);
    const action = params.get('action');

    if (action === 'open_menu') {
      return sendMenuFlex(event.replyToken);
    }

    if (action === 'add_item') {
      const itemId = params.get('item_id');
      const item = menuDB.find(function (m) {
        return m.item_id === itemId && !m.is_sold_out;
      });
      if (!item) {
        return activeClient.replyMessage(event.replyToken, {
          type: 'text',
          text: '不好意思，這道餐點暫時售完囉！',
        });
      }
      addToCart(userId, item, '');
      return sendCartFlex(event.replyToken, userId, '已加入 ' + item.name);
    }

    if (action === 'clear_cart') {
      cartDB.delete(userId);
      pendingDepositDB.delete(userId);
      return client.replyMessage(event.replyToken, {
        type: 'text',
        text: '購物車已清空！輸入「我要點餐」可重新點餐。',
      });
    }

    if (action === 'checkout_time') {
      return sendPickupTimeFlex(event.replyToken, userId);
    }

    if (action === 'select_pickup') {
      const pickupTime = params.get('time') || '15分鐘後';
      return handleDepositCheck(event, userId, pickupTime);
    }

    if (action === 'pay_cash') {
      const pickupTime = params.get('time') || '15分鐘後';
      return finalizeOrder(event, userId, pickupTime, '現場付');
    }

    if (action === 'pay_method') {
      const pickupTime = params.get('time') || '15分鐘後';
      const method = params.get('method') || '銀行轉帳 / TWQR';
      const isOver500 = params.get('over500') === '1';
      const summary = getCartSummary(userId);
      if (!summary.list.length || summary.totalAmount <= 0) {
        return client.replyMessage(event.replyToken, {
          type: 'text',
          text: '您的購物車目前是空的喔！請輸入「我要點餐」選購餐點。',
        });
      }
      return sendTransferOptionsFlex(event.replyToken, pickupTime, summary.totalAmount, method, isOver500);
    }

    if (action === 'ask_last5') {
      const pickupTime = params.get('time') || '15分鐘後';
      const payLabel = params.get('label') || '已轉帳';
      pendingDepositDB.set(userId, { pickupTime: pickupTime, payLabel: payLabel });
      return client.replyMessage(event.replyToken, {
        type: 'text',
        text: '請直接輸入您的「轉帳帳號末五碼」（例如：12345），方便店家核對【' + payLabel + '】款項。',
      });
    }

    if (action === 'cancel_order') {
      const cancelId = params.get('orderId') || '';
      const idx = ordersDB.findIndex(function (o) {
        return o.order_id === cancelId && o.user_id === userId;
      });
      if (idx !== -1) {
        ordersDB.splice(idx, 1);
      }
      return client.replyMessage(event.replyToken, {
        type: 'text',
        text: '訂單 ' + cancelId + ' 已為您取消！若需重新點餐請輸入「我要點餐」。',
      });
    }

    return Promise.resolve(null);
  }

  if (event.type === 'message' && event.message.type === 'text') {
    const userText = event.message.text.trim();

    if (pendingDepositDB.has(userId)) {
      if (!/^\d{5}$/.test(userText)) {
        return client.replyMessage(event.replyToken, {
          type: 'text',
          text: '請輸入 5 碼數字的「轉帳帳號末五碼」（例如：12345）。',
        });
      }
      const pending = pendingDepositDB.get(userId);
      pendingDepositDB.delete(userId);
      return finalizeOrder(event, userId, pending.pickupTime, pending.payLabel + ' (末五碼：' + userText + ')');
    }

    if (userText === '我要點餐') {
      return sendMenuFlex(event.replyToken);
    }

    if (userText === '購物車') {
      return sendCartFlex(event.replyToken, userId, '目前購物車');
    }

    if (userText === '去結帳' || userText === '結帳') {
      return sendPickupTimeFlex(event.replyToken, userId);
    }

    if (userText === '查詢訂單') {
      const myOrders = ordersDB.filter(function (o) {
        return o.user_id === userId;
      });
      if (myOrders.length === 0) {
        return client.replyMessage(event.replyToken, {
          type: 'text',
          text: '您目前還沒有成立的訂單喔！想點餐請輸入「我要點餐」。',
        });
      }
      const latest = myOrders[myOrders.length - 1];
      const itemsText = latest.items_detail
        .map(function (item) {
          const opt = item.options ? '（' + item.options + '）' : '';
          return '• ' + item.name + opt + ' x' + item.qty + ' = $' + item.price * item.qty;
        })
        .join('\n');

      return client.replyMessage(event.replyToken, {
        type: 'flex',
        altText: '您的最新訂單',
        contents: {
          type: 'bubble',
          body: {
            type: 'box',
            layout: 'vertical',
            contents: [
              { type: 'text', text: '您的最新訂單', weight: 'bold', size: 'lg', color: '#1DB446' },
              { type: 'text', text: '單號：' + latest.order_id, size: 'sm', margin: 'md', weight: 'bold' },
              { type: 'text', text: '預計取餐：' + latest.pickup_time, size: 'sm', margin: 'xs' },
              { type: 'text', text: '付款方式：' + latest.payment_status, size: 'sm', margin: 'xs' },
              { type: 'separator', margin: 'md' },
              { type: 'text', text: itemsText, size: 'sm', margin: 'md', wrap: true },
              { type: 'text', text: '總金額：$' + latest.total_amount, weight: 'bold', size: 'md', margin: 'md' },
              {
                type: 'button',
                style: 'secondary',
                margin: 'lg',
                height: 'sm',
                action: {
                  type: 'postback',
                  label: '取消此筆訂單',
                  data: 'action=cancel_order&orderId=' + encodeURIComponent(latest.order_id),
                },
              },
            ],
          },
        },
      });
    }

    return Promise.resolve(null);
  }

  return Promise.resolve(null);
}

app.post(
  '/callback',
  express.raw({ type: 'application/json' }),
  function (req, res) {
    const signature = req.headers['x-line-signature'];
    const rawBody = req.body;
    const channelKey = detectChannelKey(rawBody, signature);

    if (!channelKey) {
      console.error('Signature validation failed for all configured channels');
      return res.status(401).send('Signature validation failed');
    }

    let body;
    try {
      body = JSON.parse(rawBody.toString('utf8'));
    } catch (e) {
      return res.status(400).send('Invalid JSON');
    }

    const activeClient = channels[channelKey].client;
    const events = Array.isArray(body.events) ? body.events : [];

    Promise.all(events.map((ev) => handleEvent(ev, activeClient)))
      .then(function (result) {
        res.json(result);
      })
      .catch(function (err) {
        console.error(err);
        res.status(500).end();
      });
  }
);

const port = process.env.PORT || 3000;
app.listen(port, function () {
  console.log('Server is running on port ' + port);
});
