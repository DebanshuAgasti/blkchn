import PubNub from 'pubnub';
import dotenv from 'dotenv';

dotenv.config();

const credentials = {
  userId: process.env.PUBNUB_USER_ID || 'test-user',
  publishKey: process.env.PUBNUB_PUBLISH_KEY,
  subscribeKey: process.env.PUBNUB_SUBSCRIBE_KEY,
  secretKey: process.env.PUBNUB_SECRET_KEY
};

const CHANNELS = {
  TEST: 'TEST',
  BLOCKCHAIN : 'BLOCKCHAIN'
};

export class PubSub {
  constructor() {
    this.pubnub = new PubNub(credentials);
    this.pubnub.subscribe({ channels: Object.values(CHANNELS) });
    this.pubnub.addListener(this.listener());
  }

  listener() {
    return {
      message: messageObject => {
        const { channel, message } = messageObject;
        console.log(`Message received\n Channel: ${channel}. Message: ${message}`);
      }
    };
  }

  async publish({ channel, message }) {
    await this.pubnub.publish({ channel, message });
  }

  async broadcastChain() {
    await this.publish({
      channel: CHANNELS.BLOCKCHAIN,
      message: JSON.stringify('This is the blockchain message')
    });
  }

}

// test publish (only when PUBNUB_TEST_PUBLISH is set)
if (process.env.PUBNUB_TEST_PUBLISH === 'true') {
  const testPubSub = new PubSub();
  await testPubSub.publish({ channel: CHANNELS.TEST, message: 'hello pubnub' });

  setTimeout(() => {
    process.exit(0);
  }, 5000);
}


