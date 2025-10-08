"""Data generators for query data-sets."""

from __future__ import absolute_import
from __future__ import division
from __future__ import print_function

import os
import tarfile
from tensor2tensor.data_generators import generator_utils
from tensor2tensor.data_generators import problem
from tensor2tensor.data_generators import text_encoder
from tensor2tensor.data_generators import text_problems
from tensor2tensor.data_generators import translate
from tensor2tensor.utils import registry

import tensorflow as tf

# 0 is used to pad the sentence to a constant size,
# 1 is used as the EOS flag.
# Replace "0" and "1" with a slug before translating?

_TRAIN_DATA_URL = "https://storage.googleapis.com/query_model/source.tar.gz"

_TRAIN_DATA_SET = [
    [
        _TRAIN_DATA_URL,
        ("source/source.txt", "source/source.sql")
    ]
]
# _TEST_DATASETS = [
#     [
#         "http://data.statmt.org/wmt17/translation-task/dev.tgz",
#         ("dev/newstest2013.en", "dev/newstest2013.de")
#     ],
# ]


def _get_bpe_dataset(directory, filename):
  """Extract the query corpus `filename` to directory unless it's there."""
  train_path = os.path.join(directory, filename)
  # print('############### DOES EXIST???? ' + train_path)
  if not tf.gfile.Exists(train_path):
    # print('############### FILE DOES NOT EXIST - FETCHING')
    corpus_file = generator_utils.maybe_download(
        directory, "source.tar.gz", _TRAIN_DATA_URL)
    with tarfile.open(corpus_file, "r:gz") as corpus_tar:
      corpus_tar.extractall(directory)
  return train_path


@registry.register_problem
class TranslateQuery(translate.TranslateProblem):
  """Problem spec for query translation, BPE version."""

  @property
  def approx_vocab_size(self):
    return 32000

  @property
  def vocab_filename(self):
    # named consistent with the downloaded file name
    # so datagen doesn't lose its mind
    # return "source"
    return "vocab.bpe.%d" % self.approx_vocab_size

  # def get_or_create_vocab(self, data_dir, tmp_dir, force_get=False):
  #   print('################ VOCAB CREATE OR GET!!!!!' + str(data_dir) + ":" + str(tmp_dir) + ":" + str(force_get))
  #   vocab_filename = os.path.join(data_dir, self.vocab_filename)
  #   if not tf.gfile.Exists(vocab_filename) and force_get:
  #     raise ValueError("Vocab %s not found" % vocab_filename)
  #   return text_encoder.TokenTextEncoder(vocab_filename, replace_oov="UNK")

  def generate_samples(self, data_dir, tmp_dir, dataset_split):
    # print('################ GENERATE SAMPLES!!!!!')
    train = dataset_split == problem.DatasetSplit.TRAIN
    dataset_path = "source/source.txt"  # if train else "newstest2013.tok.bpe.32000"
    dataset_path2 = "source/source.sql"
    train_path = _get_bpe_dataset(tmp_dir, dataset_path)
    train_path2 = os.path.join(tmp_dir, dataset_path2)

    # Vocab
    token_path = os.path.join(tmp_dir, self.vocab_filename)
    if not tf.gfile.Exists(token_path):
      token_tmp_path = train_path  # os.path.join(data, self.vocab_filename)
      # print('############### CLONING DOWNLOADED FILE FROM ' +
      #       token_tmp_path + ' TO TOKEN PATH: ' + token_path)
      tf.gfile.Copy(token_tmp_path, token_path)
      with tf.gfile.GFile(token_path, mode="r") as f:
        vocab_data = "<pad>\n<EOS>\n" + f.read() + "UNK\n"
      with tf.gfile.GFile(token_path, mode="w") as f:
        f.write(vocab_data)

    return text_problems.text2text_txt_iterator(train_path, train_path2)
