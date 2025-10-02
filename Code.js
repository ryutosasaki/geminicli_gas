function onFormSubmit(e) {
  const SLACK_WEBHOOK_URL = 'https://hooks.slack.com/services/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';

  let message = "新しいフォームの回答がありました！\n\n";

  // e.namedValues を使用して質問と回答を取得
  // namedValues はオブジェクトで、キーが質問のタイトル、値が回答の配列
  for (let question in e.namedValues) {
    if (e.namedValues.hasOwnProperty(question)) {
      const answer = e.namedValues[question].join(", "); // 回答が複数ある場合を考慮
      message += `*${question}*: ${answer}\n`;
    }
  }

  const payload = {
    text: message,
    username: "フォーム通知ボット",
    icon_emoji: ":memo:",
  };

  const options = {
    method: "post",
    contentType: "application/json",
    payload: JSON.stringify(payload),
  };

  try {
    UrlFetchApp.fetch(SLACK_WEBHOOK_URL, options);
    Logger.log("Slackへの通知が成功しました。");
  } catch (error) {
    Logger.log("Slackへの通知に失敗しました: " + error.toString());
  }
}

// デバッグ用の関数は残しておきますが、トリガーは削除してください
function debugFormSubmit(e) {
  Logger.log("--- Debugging Form Submit ---");
  Logger.log("Event object (e): " + JSON.stringify(e));
  if (e && e.response) {
    Logger.log("e.response exists!");
    Logger.log("Form response (getItemResponses): " + JSON.stringify(e.response.getItemResponses()));
  } else {
    Logger.log("e.response is undefined or e is null/undefined.");
  }
  Logger.log("--- End Debug ---");
}