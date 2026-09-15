const postsRepo = require('./../repository/postsRepo');
const commentsRepo = require('./../repository/commentsRepo');
const AppError = require('./../utils/AppError');

exports.addComment = async (postId, userId, body) => {
  const post = await postsRepo.findById(Number(postId));
  if (!post) throw new AppError('Post not found', 404);

  if (post.locked) {
    throw new AppError('Post is locked for new comments', 409);
  }

  const comment = await commentsRepo.insert({ postId: Number(postId), authorId: Number(userId), body });
  await postsRepo.incrementCommentCount(Number(postId));

  return comment;
};