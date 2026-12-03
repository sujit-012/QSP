class SmallestWordInString 
{
	public static void main(String[] args) 
	{
		String str = "JAVA IS PROGRAMMING LANGUAGE HELLO WORLD WELCOME TO JAVA";
		System.out.println(smallestWord(str));
	}
	
	public static String smallestWord(String str)
	{
		String ans = "";
		String word = "";
		int minLength = Integer.MAX_VALUE;
		
		for(int i = 0; i < str.length(); i++)
		{
			char ch = str.charAt(i);
			
			if(ch != ' ')
			{
				word = word + ch;
			}
			else if(word.length() < minLength)
			{
				ans = word;
				minLength = word.length();
				word = "";
			}
			else
			{
				word = "";
			}
		}
		
		return ans;
	}
}
