public class Array_Trapping_Rain {
    
    public static int trapped_Rain (int height[], int width){

        int n = height.length;

        // calculate the Left Max boundary of array

        int leftMax[] = new int [n];
        leftMax[0] = height[0];  //we start the leftMax with 4 and so on 
        for ( int i = 1; i < n; i++){
            leftMax[i] = Math.max(height[i], leftMax[i-1]);
        }

        // calculate the Right Max boundary of array
        int rightMax[] = new int [n];
        rightMax[n-1] = height[n-1]; // this will start the array for back side 
        for (int i = n-2; i >= 0; i--){
            rightMax[i] = Math.max(height[i], rightMax[i+1]);
        }

        //lopp to finf Minuman
    
        int tarppeddWater = 0;

        for ( int i = 0; i < n; i++){
            
            //  Water Level = minuman ( Left max boundary ,Right max boundary )
            int waterLeve = Math.min(leftMax[i], rightMax[i]) ;

             // formula  tarped water = (Water Level - height[i]) * width     // width = 1
           tarppeddWater += (waterLeve - height[i]) * width;

        }
         return tarppeddWater;
    }
    public static void main ( String args[]){
        int width = 1;
        //  int height[] = {0, 1, 0,  2, 1, 0, 1, 3, 2, 1, 2, 1}; 
        int height[] = {4, 2, 0, 6, 3, 2, 5};
        // int height[] = {4, 2, 0, 3, 2, 5};

       int ans =  trapped_Rain(height, width);


        System.out.println("Trapped water is the = " + ans);
    }
}
