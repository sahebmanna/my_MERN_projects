import dayjs from "dayjs";
import { createRequire } from 'module';
const require = createRequire(
    import.meta.url);
const { serve } = require("@upstash/workflow/express");
import Subscription from "../models/subscription.models.js";

const REMINDER = [7, 5, 2, 1]; // 7 days, 5 days, 2 days, 1 day, on the day of renewal

export const sendRemainder = serve(async(context) => {
    const { subscriptionId } = context.requestPayload;
    const subscription = await fetchSubscription(context, subscriptionId);
    if (!subscription || !subscription.status !== "active")
        return;
    const renewalDate = dayjs(subscription.renewalDate);
    if (renewalDate.isBefore(dayjs())) {
        console.log(`Renewal date has passed for subscription ${subscriptionId}. Stopping workflow.`);
        return;
    }

    for (const days of REMINDER) {
        const reminderDate = renewalDate.subtract(days, 'day');
        if (reminderDate.isAfter(dayjs())) {
            await sleepUntilReminder(context, `Remainder ${days} days`, reminderDate);

        }
        await triggerRemainder(context, `Remainder ${days} days before`);

    }
});

const fetchSubscription = async(context, subscriptionId) => {

    return await context.run('get subscription', () => {
        return Subscription.findById(subscriptionId).populate('user', 'name email');
    })
}

const sleepUntilReminder = async(context, label, date) => {
    console.log(`Sleeping until ${label} reminder at ${label}`);
    await context.sleepUntil(date.toDate());

}
const triggerRemainder = async(context, label) => {
    console.log(`Triggering ${label} reminder`);
    await context.run(label, () => {
        // Here you would implement the logic to trigger the reminder, e.g., send an email or notification
        // For example:
        // await sendReminderEmail(subscription.user.email, subscription);
    });
}