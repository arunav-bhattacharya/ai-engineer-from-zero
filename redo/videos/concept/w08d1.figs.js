/* The flat figures of the w08d1 concept video (Origin kinds, redo/site/figs/kinds.js). st.beat moves the accent to the
   thing that the voice names.
   trip · sequence. Claim: the model asks, and your code runs the tool. Reason: two parties talk in turns, and the order
     matters (choose-a-figure question 4). The messages are those of the lesson figure trip (redo/site/figs/w08d1.js); here
     the accent follows the message that the voice names (beat 1 to 4 of its step).
   tokens · chart. Claim: the description of a tool goes with each request, and it costs tokens. Reason: numbers to compare
     (question 1). 27 and 354 tokens on the test Mac (lesson part 2). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  function trip(phone, st) {
    var on = st ? st.beat : 2;
    return K.seq(phone, ['your app', 'the model'], [
      { from: 0, t: '1. the question and the list of tools', on: on === 0 }, { from: 1, t: '2. tool_use: get_bill, BILL-1001, id 01', on: on === 1 },
      { from: 0, t: '3. tool_result: City Power, $84.20, id 01', on: on === 2 }, { from: 1, t: '4. end_turn: "Your bill is $84.20."', on: on === 3 }
    ], 'Your app and the model talk in four messages. One: your app sends the question and the list of tools. Two: the model asks for get_bill with BILL-1001 and the id 01. Your code runs the tool. Three: your app sends the result, City Power, 84 dollars 20, with the same id 01. Four: the model answers.');
  }

  function tokens(phone) {
    return K.rows(phone, null, [
      ['the question alone', '27 tokens', 27 / 354, false, 'mint'],
      ['the question and one tool', '354 tokens', 1, true]
    ], 'Tokens of one request on the test Mac: the question alone is 27 tokens, and the question with one tool is 354 tokens.');
  }

  window.CONCEPT_FIGS = { trip: trip, tokens: tokens };
})();
