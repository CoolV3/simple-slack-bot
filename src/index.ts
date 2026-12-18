import {App} from "@slack/bolt"
import {config} from "dotenv"

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!
});

(async () => {
    app.event("member_joined_channel", async ({event, say}) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`Welcome <@${event.user}> to the channel! :blob-cool:`)
        }
    })

    app.event("member_left_channel", async ({event, say, client}) => {
        if (event.channel === process.env.CHANNEL_ID) {
            const leftmessage = await say(`Oh no! <@${event.user}> left the channel.`)
            await client.reactions.add({channel: event.channel, timestamp: leftmessage.ts, name: "hs"})
        }
    })

    await app.start(process.env.PORT || 3000)

    app.logger.info("Slack bot is running!")
})();

