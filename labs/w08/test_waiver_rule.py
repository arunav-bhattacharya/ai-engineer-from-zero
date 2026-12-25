# w08/test_waiver_rule.py: test the workflow's rule with a fake model. No model is called.
import fixed_workflow as wf


def fake_chat(messages, system=None, **kwargs):
    if system.startswith("Label"):        # step 1 always says "waiver" here
        return "waiver"
    return "approved" if "is approved" in system else "declined"   # step 4 just echoes the decision


def test_waiver_rule(monkeypatch):
    monkeypatch.setattr(wf, "chat", fake_chat)
    assert wf.handle("Please remove the late fee on ACC-1001.") == "approved"   # no waiver this year
    assert wf.handle("Please remove the late fee on ACC-1002.") == "declined"   # already had one
    assert "account ID" in wf.handle("Please remove my late fee.")              # no ID: ask for it
