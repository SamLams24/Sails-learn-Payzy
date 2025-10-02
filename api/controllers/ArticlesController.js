/**
 * ArticlesController
 *
 * @description :: Server-side actions for handling incoming requests.
 * @help        :: See https://sailsjs.com/docs/concepts/actions
 */

module.exports = {
  list: function (req, res) {
    Articles.find({}).exec(function (err, articles) {
      if (err) {
        res.send(500, { error: "Database Error !" });
      }
      res.view("list", { articles: articles });
    });
  },
  add: function (req, res) {
    res.view("add");
  },
  create: function (req, res) {
    var title = req.query.title;
    var body = req.query.body;

    Articles.create({ title: title, body: body }).exec(function (err) {
      if (err) {
        res.send(500, { error: "Database Error" });
      }

      res.redirect("/articles/list");
    });
  },
  delete: function (req, res) {
    if (!req.params.id) {
      res.send(500, { error: "No ID Specified" });
    }
    Articles.findOne({ id: req.params.id }).exec(function (err, found) {
      if (err || !found) {
        return res.send(500, { error: "Article Not Found" });
      }
    });
    Articles.destroy({ id: req.params.id }).exec(function (err) {
      if (err) {
        res.send(500, { error: "Database Error" });
      }
      res.redirect("/articles/list");
    });
    return false;
  },
  edit: function (req, res) {
    Articles.findOne({ id: req.params.id }).exec(function (err, article) {
      if (err || !article) {
        return res.status(500).send({ error: "Article Not Found" });
      }
      res.view("edit", { article: article });
    });
  },
  update: function (req, res) {
    var title = req.body.title;
    var body = req.body.body;

    Articles.update({ id: req.params.id }, { title: title, body: body }).exec(
      function (err) {
        if (err) {
          res.send(500, { error: "Database Error" });
        }

        res.redirect("/articles/list");
      }
    );
    return false;
  },
};
