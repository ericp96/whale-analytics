import sys
import os
from flask import Flask, request, jsonify
import tensorflow as tf

server=os.environ.get('SERVER')
servable_name=os.environ.get('SERVABLE_NAME')
problem=os.environ.get('PROBLEM')
t2t_usr_dir=os.environ.get('COMPONENT_DIR')
data_dir=os.environ.get('DATA_DIR')

app = Flask(__name__)

tf.logging.set_verbosity(tf.logging.INFO)

tf.logging.info("Starting Query server")

@app.route("/")
def root():
    text = request.args.get('query', '')
    if len(text) == 0:
        tf.logging.error('No text sent in request!')

    tf.logging.info("Generating query for text: %s" % (text))

    cmd = (
        "t2t-query-server "
        "--server=" + server + " "
        "--servable_name=" + servable_name + " "
        "--problem=" + problem + " "
        "--data_dir=" + data_dir + " "
        "--t2t_usr_dir=" + t2t_usr_dir + " "
        "--inputs_once=\"" + text + "\"")

    # tf.logging.info("Cmd: %s" % (cmd))

    result = os.popen(cmd).read()

    query = result.split('\n')[5][:-1]
    
    print("Query: " + query)

    return jsonify({'text': text, 'query': query})
