export type Passage = string | { quote: string } | { figure: 'feed' }
export type Chapter = { heading?: string, content: Passage[] }

export const articles: Record<string, Chapter[]> = {
  '01': [
    {
      content: [
        'For eleven years, if you searched for a particular fault in a particular Japanese cassette deck, the first thing you found was a photograph of a kitchen table. There was a saucer of screws, a green towel, and, just inside the frame, the orange paw of a cat.',
        'I know this because I have the deck. It belonged to my father. Every few years it starts eating the ends of songs, and every few years I forget how to fix it. I go looking for the man with the cat.',
        'In February I tried again. I found a beautifully organized guide to the seven most common reasons cassette players eat tapes. I found a product comparison, a video with an oddly measured voice, and a conversation between two accounts with identical biographies. One asked my exact question. The other thanked it for asking.',
        'It took me most of a Sunday to find the kitchen.',
      ],
    },
    {
      heading: 'A room full of replies',
      content: [
        'The internet has always contained machines talking to other machines. Somewhere, a computer is asking another computer for the time. A crawler is finding a new page. A spam filter is making the excellent decision to spare me a business opportunity in the shipping industry.',
        'What has changed is the part of the house in which we hear them. There used to be a door between the machinery and the room where everyone sat around the table. The door has come off its hinges.',
        'Consider the little exchange I found about the tape deck. The question had a title, a date, and a portrait beside it. The answer was courteous, thorough, and completely circular. It repeated the fault as a possible cause of the fault. Below it was an invitation to rate the quality of the discussion.',
        'I can’t tell you who wrote either half. That uncertainty is part of the cost. I had gone online to spend ten minutes finding a piece of advice. I spent those ten minutes trying to decide whether a conversation had taken place.',
        { quote: 'I used to read a stranger’s words for what they knew. Now I read them for evidence that the stranger exists.' },
        'There is a temptation to call this the death of the internet. It makes a good headline and a poor description of a Saturday morning. My phone is alive with people. My cousin has sent seven pictures of a dog in a bicycle basket. Someone in the neighborhood group has found a set of keys. A friend in Lisbon is typing.',
        'It’s the public part that feels empty. The bit where you used to bump into somebody you didn’t already know.',
      ],
    },
    {
      heading: 'The arithmetic of attention',
      content: [
        'My first job after college involved looking after the comments on a small magazine’s website. The software could display sixty comments on a page. In the morning I knew roughly how much coffee I could make before the first page filled up.',
        'Sixty was a design decision someone had made long before I arrived. It had an unexpected consequence. Almost nobody read the sixty-first most recent comment. A single line of code had established the size of our public square.',
        'Imagine that page today. Give every person who leaves a comment a little entourage of automatic replies. Keep the number of people exactly the same. Watch what happens to the room.',
        { figure: 'feed' },
        'At two automatic replies per comment, forty people have disappeared from the first page. All forty are still there, talking at the same rate, perhaps making better points than they did yesterday. A manager looking at the activity report will see a spectacular improvement.',
        'A machine doesn’t need to pass for a person to do this. It just needs to occupy the next available space.',
        'A feed has a bottom, even when the software promises it doesn’t. Mine ends when the train reaches my stop. Yours might end when the kettle boils. All the money and ingenuity devoted to making more material appear on our screens has yet to produce an extra minute between two stations.',
      ],
    },
    {
      heading: 'The quiet migration',
      content: [
        'I called Ruth, who used to moderate the site with me. We spent a while remembering the usernames of people we had never met. There was a glazier who wrote extraordinary reviews of dance performances. A schoolteacher who would appear on the first cold day of the year to explain, again, how to bleed a radiator.',
        '“Where would you put the radiator thing now?” I asked.',
        '“Oh, in the building chat,” she said immediately.',
        'That answer has stayed with me. A building chat is an excellent place to explain a radiator. The neighbors probably have the same model. Someone can come upstairs with a key. If you are wrong, the correction will arrive quickly and may be accompanied by a towel.',
        'But what happens to the person in the identical building a few streets away, on the first cold morning of next year?',
        { quote: 'The web’s great, improbable gift was that you could overhear the answer to a question you hadn’t yet learned to ask.' },
        'For a while we got that gift as a by-product of daily life. We went somewhere public because that was where the people were. We left the door open because closing it took work. The archive accumulated around us like rings in a tree.',
        'Now the work is in keeping the door open. Someone has to remove the flood of sales pitches, pay for the server, deal with the person who insists on being cruel. Someone has to decide whether a stranger asking an unusually precise question is worth an unusually precise answer.',
        'I understand the appeal of a smaller room. I have moved most of my own conversations into one. There is relief in knowing who will see your unfinished thought. There is also a peculiar sadness in watching the public record of our lives become a record of what we wanted to sell.',
      ],
    },
    {
      heading: 'A small act of maintenance',
      content: [
        'I finally found the photograph through a link in an old email. The forum had changed addresses twice. The author’s name was Martin. His instructions were nine lines long, including an apology for the quality of the photographs and a warning about the spring that would attempt to escape across the kitchen.',
        'The spring did exactly as advertised.',
        'Below the instructions, a second person had added a photograph of a slightly different version of the mechanism. A third had circled the place to press with the tip of a pencil. The thread covered six years. The last entry, from a visitor in Finland, was a single word of thanks.',
        'There was an answer to my question here. There was something else, too. A little history of people going to the trouble of making their experience available to the next person. The second photograph mattered because the first had failed somebody. The circle mattered because even with two photographs the thing was hard to see.',
        'It would be easy to turn this into an argument for doing everything by hand. In fact, the only reason I could read the Finnish visitor’s other contributions was a very good piece of translation software. I would happily give a machine the job of finding the broken links in that forum, or making the tiny lettering in Martin’s photographs searchable.',
        'What I want to keep is the chain of obligation. I tried this. It worked for me. If it doesn’t work for you, come back and tell me where you got stuck.',
        'That evening I put the deck back together and made a recording. Halfway through the second side I heard my father cough. I had taped over an old recording of the kitchen at home, and a few seconds of room sound had survived in the gap between songs.',
        'I went back to the forum. Registration was still open. I took a picture of the spring in its proper place, drew an arrow, and uploaded it. I included the serial number of my machine, which differed from Martin’s by one letter.',
        'Three weeks later an email arrived. Somebody wanted to know what sort of pencil I’d used.',
      ],
    },
  ],
  '02': [
    {
      content: [
        'At half past six the tide has pulled so far away from the village that you can walk out to where the gulls usually sit on the water. A man in a yellow coat is picking blue string out of the shingle. Above him, a small sign warns boats against dropping anchor.',
        'I have come here to photograph the internet. For the first hour I photograph the sign.',
        'The trouble with a cable landing is that, when everything goes according to plan, there is very little to see. The cable is buried, the buildings are unmarked, and the sea keeps its own counsel. Today a crew is getting ready to bring a new line ashore. For a few hours the whole arrangement will be visible.',
      ],
    },
    {
      heading: 'The length of a morning',
      content: [
        'From the promenade the ship appears to be standing still. I put a finger against the glass of the bus shelter to mark the position of its bow. By the time I finish a paper cup of coffee it has moved the width of a fingernail.',
        'On the beach, men and women in bright jackets work at a different speed. An orange float appears. Then another, then an entire bright necklace between the ship and the beach. A winch starts up behind a plywood fence. The sound carries surprisingly well across wet sand.',
        'A woman named Jo has brought her son to watch before school. He is disappointed by the color of the cable. He had expected it to glow.',
        { quote: 'For a few hours the internet has a weight, a smell, and a tide table.' },
        'I had expected something bigger. Where the black line comes out of the water it looks about the size of the hose that supplies a fire engine. Two members of the crew stand on either side of it, talking into radios. Occasionally one of them bends to inspect the surface, the way you might examine a piece of fruit.',
        'Jo tells me her mother worked at the old telephone exchange. People used to come to the house when the line went down. Her mother would put on a good coat and walk up the hill to find out what had happened.',
      ],
    },
    {
      heading: 'Going underground',
      content: [
        'By lunchtime the floats have been collected in a heap. A machine is moving the beach from one side of a trench to the other. A dog has taken a great interest in this work.',
        'Soon there will be a perfectly ordinary stretch of shingle here again. The municipal bench will face the same empty horizon. The sign about anchors will go on giving its solitary instruction to the sea.',
        'On the bus home I send Jo the photograph she asked for. It shows her son, small against the water, pointing at the ship. A little circle turns for a moment in the corner of the screen. I find myself wondering which beach the picture will cross.',
      ],
    },
  ],
  '03': [
    {
      content: [
        'My sister says my name twice when she knows I’m up to something. The second time is always a little lower. On Monday morning, seven seconds into an experiment that was supposed to last a week, I heard both of them.',
        'I had told her what I was doing. At some point in the next seven days, with her permission, I would send her a voice message produced by a piece of software trained on recordings of me. She would try to spot it. She accepted the challenge with the grim delight of an older sibling.',
        'The message was a question about a chair.',
      ],
    },
    {
      heading: 'Learning the instrument',
      content: [
        'For the training session I had shut myself in the bedroom with a microphone and a glass of warm water. I read instructions for assembling a bookcase, part of an essay about a lighthouse, and the opening pages of a cookbook. Every time a bus passed outside, I stopped and began the sentence again.',
        'Listening back to the first sample was unpleasant in a familiar way. There was the peculiar whistle on my S. There was the little shelf my voice builds in the middle of a long sentence, a place to rest before committing to the end. Even my husband, listening from the next room, called out to ask who I was talking to.',
        'I typed out a question about borrowing a folding chair for dinner on Friday and sent the result to my sister.',
        { quote: '“You called it the folding chair,” she said. “We call it the bad chair.”' },
        'I protested that this was a failure of the script, which I had written myself. She offered to let me try again.',
      ],
    },
    {
      heading: 'A private language',
      content: [
        'By Thursday I had become a fairly proficient director of my own performance. A comma could buy me a breath. Spelling a word badly sometimes gave it the right sound. I started writing down the noises I made when I was trying to remember things.',
        'I sent four more messages. My sister identified three. The one that slipped through was a brief, irritated acknowledgment that I had forgotten to pick up a parcel. I had been genuinely irritated when I typed it.',
        'On Sunday she called. We talked for half an hour about our mother’s garden. At some point we started doing impressions of a neighbor who used to lean over the fence to offer devastating assessments of the tomatoes. We could both do him perfectly.',
        'I have no recordings of that man. My sister and I have kept his voice in circulation for twenty years, passing it back and forth, exaggerating different parts until we arrived at a version we liked. I suspect he would barely recognize it.',
        'On Friday she brought the chair. It collapsed during dessert.',
      ],
    },
  ],
  '04': [
    {
      content: [
        'At nine on the last night, Maribel turns the little cardboard clock on the door to CLOSED and lets everybody finish their hour. There are three customers. Two are playing the same game against each other, six feet apart. The third is looking for a document he saved here in March.',
        'The computers are going to a school. The chairs have been promised to a cousin. Nobody has asked for the enormous laminated map of time zones above the counter.',
        'When the café opened, the map was the most important piece of equipment in the room. A customer would come in with a name and a city, and Maribel would work out whether it was a decent hour to call. If it was too early, there was coffee.',
        'She remembers the first time a grandmother in the neighborhood saw a baby on a webcam. The entire room stood up. For weeks afterward people would ask about the baby.',
      ],
    },
    {
      heading: 'One more minute',
      content: [
        'The man who came for the document finds it in a folder called New Folder (4). Maribel prints two copies and puts them in a manila envelope. He asks where he should go next time. She writes the address of a stationery shop on the flap.',
        'At ten the boys finish their game. One takes a picture of the other sitting at the computer. They switch places and do it again.',
        'Maribel shuts down the machines one at a time. With each little fan that stops, the refrigerator behind the counter gets louder. Finally there is just the refrigerator and the traffic outside.',
        'I ask about the map. She rolls it up carefully and hands it to me.',
      ],
    },
  ],
  '05': [
    {
      content: [
        'There it is, at the far edge of this sentence, keeping time.',
        'I have spent most of the morning watching a thin vertical line appear and disappear. It is the only movement on my screen that asks nothing of me. The little red circle wants an answer. The bouncing icon wants an update. The spinning wheel would like me to be patient.',
        'The cursor has all day.',
        'Recently a pale gray sentence has started appearing in front of it. The sentence is usually sensible. Once or twice it has been exactly the sentence I was going to write, which is an unnerving thing to discover about a thought you were quite pleased with.',
        'I turned the suggestion off. It took a while to find the setting. By the time I got back to the document I had forgotten how I meant to end the paragraph.',
        'The line was still there. On, off. On, off.',
        'A tiny lighthouse marking the extent of what I know.',
      ],
    },
  ],
  '06': [
    {
      content: [
        'In January I asked twelve people to send me the address of one website they would be sorry to lose. Then I made a search engine that only knew about those twelve sites.',
        'The collection included a dictionary of regional expressions, a history of municipal swimming pools, a repair manual for a long-discontinued synthesizer, and nine years of field notes from a woman who watches birds from the roof of a hospital.',
        'The first search I tried was “home.” The best result was a photograph of an empty pool in winter. Somebody had brought a kitchen chair down into the deep end.',
      ],
    },
    {
      heading: 'The pleasure of an edge',
      content: [
        'A small index is very good at telling you when it has nothing to offer. I searched for a restaurant near the station. Zero results. I searched for my own name. Zero results. I felt a surprising amount of affection for that second zero.',
        'After a week I added a button that showed every page containing a word in the order in which it had been written. “Blue” took me from a wiring diagram through a series of very cold mornings in a public bath to the wing of a jay.',
        'There was a problem with the birds. Their observer had written more than everybody else put together. For several days almost every search ended on the hospital roof. I considered limiting each site to a single result, then spent an evening reading about the resident pair of kestrels and left things alone.',
        'In March I sent the address to the twelve contributors. By dinner I had received six suggestions for a thirteenth site. I put them in a folder. There is a chance that, given enough time, I will build the whole internet again.',
      ],
    },
  ],
}
