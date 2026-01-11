export interface RootState {
    user: any; // update this if you have a typed user state
}

export interface TextSkeletonProps {
    text: string;
    delay?: number;
}

export interface CountProps {
    count?: number;
}

export interface HeadingProps {
    count?: number;
    width?: string | number;
}

export interface RootState {
    user: any; // update this if you have a defined user type
  }
  
 export  interface ImageSkeletonProps {
    imgSrc: string;
    altText: string;
    delay?: number;
  }