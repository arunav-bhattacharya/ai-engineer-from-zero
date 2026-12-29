# w09/count_pieces.py: how many pieces of code connect the assistants to the systems, without and with MCP?
# The numbers of the video "What MCP is". Run: uv run python w09/count_pieces.py      (no model, no key)
def without_mcp(assistants, systems):
    return assistants * systems        # one piece for each pair


def with_mcp(assistants, systems):
    return assistants + systems        # one piece for each assistant, and one server for each system


if __name__ == "__main__":
    print("assistants  systems  without MCP  with MCP")
    for a, s in [(3, 3), (1, 3), (3, 10)]:
        print(f"{a:10}  {s:7}  {without_mcp(a, s):11}  {with_mcp(a, s):8}")
