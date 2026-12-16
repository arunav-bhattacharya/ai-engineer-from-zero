# w08/handlers/reminders.py: the code behind the operations with the tag "reminders". Fake data, in memory.
REMINDERS = {}


def list_reminders(user_id):
    return REMINDERS.get(user_id, [])


def create_reminder(user_id, bill_id, remind_on):
    REMINDERS.setdefault(user_id, []).append({"billId": bill_id, "remindOn": remind_on})
    return REMINDERS[user_id]
