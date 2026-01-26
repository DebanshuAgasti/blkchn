import PubNub from 'pubnub';
import dotenv from 'dotenv';

dotenv.config();

const credentials = {
  userId: process.env.PUBNUB_USER_ID || `node-${Math.random()}`,
  publishKey: process.env.PUBNUB_PUBLISH_KEY,
  subscribeKey: process.env.PUBNUB_SUBSCRIBE_KEY,
  secretKey: process.env.PUBNUB_SECRET_KEY
};

const CHANNELS = {
  TEST: 'TEST',
  BLOCKCHAIN: 'BLOCKCHAIN'
};

export class PubSub {
  constructor({ blockchain } = {}) {
    this.blockchain = blockchain;
    this.pubnub = new PubNub(credentials);
    // store local publisher id
    this.userId = credentials.userId;

    this.subscribeToChannels();
    this.pubnub.addListener(this.listener());
  }

  subscribeToChannels() {
    this.pubnub.subscribe({
      channels: Object.values(CHANNELS)
    });
  }

  listener() {
    return {
      message: (messageObject) => {
        const { channel, message, publisher } = messageObject;

        // REDUNDANT RELATION CHECK (core logic)
        if (publisher === this.userId) {
          return; // ignore self-published messages
        }

        this.handleMessage(channel, message);
      }
    };
  }

  handleMessage(channel, message) {
    console.log(
      `Message received. Channel: ${channel}. Message: ${JSON.stringify(message)}`
    );

    if (channel === CHANNELS.BLOCKCHAIN && this.blockchain) {
      this.blockchain.replaceChain(message);
    }
  }

  async publish({ channel, message }) {
    await this.pubnub.publish({
      channel,
      message
    });
  }

  async broadcastChain() {
    if (!this.blockchain) return;

    await this.publish({
      channel: CHANNELS.BLOCKCHAIN,
      message: this.blockchain.chain
    });
  }
}
