import json
from datetime import datetime

FILE_PATH = "analysis_history.json"

def save_analysis(data):

    try:
        with open(FILE_PATH, "r") as f:
            history = json.load(f)
    except:
        history = []

    data["timestamp"] = str(datetime.now())
    history.append(data)

    with open(FILE_PATH, "w") as f:
        json.dump(history, f, indent=4)
