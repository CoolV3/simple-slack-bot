import {App} from "@slack/bolt"
import {config} from "dotenv"

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!
});



(async () => {

    const mentionReplies: string[] = ["Whats up?", ":question:", ":hii:"]

    app.event("member_joined_channel", async ({event, say}) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`Welcome <@${event.user}> to the channel! :blob-cool:`)
        }
    })

    app.event("member_left_channel", async ({event, say, client}) => {
        if (event.channel === process.env.CHANNEL_ID) {
            const leftmessage = await say(`Oh no! <@${event.user}> left the channel.`)
            if (leftmessage.ts === undefined) return
            await client.reactions.add({channel: event.channel, timestamp: leftmessage.ts, name: "hs"})
        }
    })

    app.event("app_mention", async ({event, say}) => {
        const reply = mentionReplies[Math.floor(Math.random() * mentionReplies.length)];
        if (event.channel === process.env.CHANNEL_ID) {
            await say(reply ?? ":hi:")
        }
    })

    await app.start(process.env.PORT || 3000)

    app.logger.info("Slack bot is running!")
})();

