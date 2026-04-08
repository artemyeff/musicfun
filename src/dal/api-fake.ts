
export type GetTrackDetailsOutputData = {
  id: string;
  attributes: {
    title: string;
    lyrics: string | null;
  };
};

export type GetTrackDetailsOutput = {data: GetTrackDetailsOutputData}


export const getTrack = (trackId: string) => {
    const promise:Promise<GetTrackDetailsOutput> = Promise.resolve({})

    return promise
}


type AttachmentsDto = {
  url: string;
};

type TrackListItemOutputAttributes = {
  title: string;
  attachments: Array<AttachmentsDto>;
};

export type TrackListItemOutput = {
  id: string;
  attributes: TrackListItemOutputAttributes;
};

export type GetTrackOutput = {
  data:Array<TrackListItemOutput>
}

export const getTracks = () => {
    const promise: Promise<GetTrackOutput> =  Promise.resolve({

    })

    return promise
}