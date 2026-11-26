import * as React from "react";
import { Avatar, Box, Link, Stack, Typography } from "@mui/material";
import PlayCircleIcon from "@mui/icons-material/PlayCircle";

type TweetData = {
  url: string;
  text: string;
  created_at: string;
  author: { name: string; screen_name: string; avatar_url: string };
  media?: { all?: TweetMedia[] };
};

// video / gif can not be printed: their thumbnail (or a placeholder) is shown instead
type TweetMedia = {
  type: "photo" | "video" | "gif";
  url: string;
  thumbnail_url?: string;
};

const MediaItem = (props: { media: TweetMedia }) => {
  const { media } = props;
  if (media.type === "photo") {
    return (
      <Box
        component="img"
        src={media.url}
        sx={{ width: "100%", borderRadius: 1 }}
      />
    );
  }
  // video / gif: thumbnail with a play mark; gray box when there is no thumbnail
  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        aspectRatio: "16 / 9",
        borderRadius: 1,
        overflow: "hidden",
        backgroundColor: "#9e9e9e",
        backgroundImage: media.thumbnail_url
          ? `url(${media.thumbnail_url})`
          : undefined,
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <PlayCircleIcon sx={{ fontSize: 56, color: "#ffffff" }} />
      <Typography
        variant="caption"
        sx={{ position: "absolute", right: 6, bottom: 4, color: "#ffffff" }}
      >
        {media.type === "gif" ? "GIF" : "VIDEO"}
      </Typography>
    </Box>
  );
};

// The twitter widget is an iframe and its images are not printed.
// This card is shown instead of it when printing (see PrintStyles).
// Data comes from the fxtwitter API, which allows CORS requests.
const TweetPrintCard = (props: { tweetId: string; url: string }) => {
  const [tweet, setTweet] = React.useState<TweetData | undefined>(undefined);

  React.useEffect(() => {
    let cancelled = false;
    fetch(`https://api.fxtwitter.com/status/${props.tweetId}`)
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((json) => {
        if (!cancelled) {
          setTweet(json.tweet);
        }
      })
      .catch((error) => console.error("fail to fetch tweet", error));
    return () => {
      cancelled = true;
    };
  }, [props.tweetId]);

  const medias = tweet?.media?.all ?? [];

  return (
    <Box
      className="tweet-print"
      sx={{
        border: 1,
        borderColor: "divider",
        borderRadius: 2,
        p: 1.5,
        my: 1,
        breakInside: "avoid",
      }}
    >
      {tweet ? (
        <>
          <Stack direction="row" spacing={1} alignItems="center">
            <Avatar src={tweet.author.avatar_url} alt={tweet.author.name} />
            <Box>
              <Typography variant="subtitle2">{tweet.author.name}</Typography>
              <Typography variant="caption" color="text.secondary">
                @{tweet.author.screen_name}
              </Typography>
            </Box>
          </Stack>
          <Typography
            variant="body2"
            sx={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere", my: 1 }}
          >
            {tweet.text}
          </Typography>
          {medias.length > 0 ? (
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: medias.length > 1 ? "1fr 1fr" : "1fr",
                gap: 0.5,
              }}
            >
              {medias.map((m, i) => (
                <MediaItem media={m} key={`${m.url}-${i}`} />
              ))}
            </Box>
          ) : null}
          <Typography variant="caption" color="text.secondary">
            {new Date(tweet.created_at).toLocaleString()}
          </Typography>
        </>
      ) : null}
      {/* a long url has no break point: wrap it anywhere so it stays in the card */}
      <Typography
        variant="caption"
        display="block"
        sx={{ overflowWrap: "anywhere" }}
      >
        <Link href={props.url}>{props.url}</Link>
      </Typography>
    </Box>
  );
};

export default TweetPrintCard;
